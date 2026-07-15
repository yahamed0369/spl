"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertCircle, Plus } from "lucide-react";
import ConfirmModal from "@/components/ui/confirm-modal";
import { ProductForm, ProductList } from "@/components/admin/ProductManager";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  description?: string;
  image?: string;
  categoryId: string;
  category?: Category;
  sku: string;
  images?: string[];
  isFeatured?: boolean;
}

export default function ProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const dataFetchedRef = useRef(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmMeta, setConfirmMeta] = useState<{
    id: string;
    name?: string;
  } | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/categories"),
      ]);

      if (!productsRes.ok || !categoriesRes.ok) {
        throw new Error("Failed to fetch data");
      }

      setProducts(await productsRes.json());
      setCategories(await categoriesRes.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    } else if (
      status === "authenticated" &&
      session &&
      (session.user as { role?: string })?.role !== "ADMIN"
    ) {
      router.push("/");
    }
  }, [status, session, router]);

  // Fetch products and categories only once
  useEffect(() => {
    if (
      status === "authenticated" &&
      session &&
      (session.user as { role?: string })?.role === "ADMIN" &&
      !dataFetchedRef.current
    ) {
      dataFetchedRef.current = true;
      fetchData();
    }
  }, [status, session, fetchData]);

  const handleDelete = (id: string, name?: string) => {
    setConfirmMeta({ id, name });
    setConfirmOpen(true);
  };

  const performDelete = async () => {
    if (!confirmMeta) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/products/${confirmMeta.id}`, {
        method: "DELETE",
      });

      let body: { error?: string } | null = null;
      try {
        body = await res.json();
      } catch {
        body = null;
      }

      if (!res.ok) {
        const msg = body?.error || "Failed to delete product";
        throw new Error(msg);
      }

      await fetchData();
      setConfirmOpen(false);
      setConfirmMeta(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setConfirmOpen(false);
      setConfirmMeta(null);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <p className="text-gray-500 mt-1">Manage your products</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900">Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {showForm ? (
        <ProductForm
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          onSuccess={() => {
            fetchData();
            setShowForm(false);
            setEditingProduct(null);
          }}
          editingProduct={editingProduct as any}
          categories={categories}
        />
      ) : (
        <>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Product
          </Button>
          <ProductList
            products={products as any}
            onEdit={(product) => {
              setEditingProduct(product as any);
              setShowForm(true);
            }}
            onDelete={handleDelete}
            onAdd={() => {
              setEditingProduct(null);
              setShowForm(true);
            }}
          />
        </>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Delete Product"
        description="This will permanently delete the selected product and its image."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={performDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setConfirmMeta(null);
        }}
      />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertCircle, Plus } from "lucide-react";
import ConfirmModal from "@/components/ui/confirm-modal";
import { BlogForm, BlogList } from "@/components/admin/BlogManager";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image?: string;
  categoryId: string;
  category?: Category;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export default function BlogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const dataFetchedRef = useRef(false);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmMeta, setConfirmMeta] = useState<{
    id: string;
    title?: string;
  } | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    } else if (
      status === "authenticated" &&
      session &&
      session.user.role !== "ADMIN"
    ) {
      router.push("/");
    }
  }, [status, session, router]);

  // Fetch blogs and categories only once
  useEffect(() => {
    if (
      status === "authenticated" &&
      session &&
      session.user.role === "ADMIN" &&
      !dataFetchedRef.current
    ) {
      dataFetchedRef.current = true;
      fetchData();
    }
  }, [status, session]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [blogsRes, categoriesRes] = await Promise.all([
        fetch("/api/admin/blogs"),
        fetch("/api/admin/categories"),
      ]);

      if (!blogsRes.ok || !categoriesRes.ok) {
        throw new Error("Failed to fetch data");
      }

      setBlogs(await blogsRes.json());
      setCategories(await categoriesRes.json());
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string, title?: string) => {
    setConfirmMeta({ id, title });
    setConfirmOpen(true);
  };

  const performDelete = async () => {
    if (!confirmMeta) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/blogs/${confirmMeta.id}`, {
        method: "DELETE",
      });

      let body: any = null;
      try {
        body = await res.json();
      } catch (e) {
        body = null;
      }

      if (!res.ok) {
        const msg = body?.error || "Failed to delete blog";
        throw new Error(msg);
      }

      await fetchData();
      setConfirmOpen(false);
      setConfirmMeta(null);
    } catch (err: any) {
      setError(err.message);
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
        <h1 className="text-3xl font-bold text-gray-900">Blogs</h1>
        <p className="text-gray-500 mt-1">Manage your blog posts</p>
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
        <BlogForm
          onClose={() => {
            setShowForm(false);
            setEditingBlog(null);
          }}
          onSuccess={() => {
            fetchData();
            setShowForm(false);
            setEditingBlog(null);
          }}
          editingBlog={editingBlog}
          categories={categories}
        />
      ) : (
        <>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Blog
          </Button>
          <BlogList
            blogs={blogs}
            onEdit={(blog) => {
              setEditingBlog(blog);
              setShowForm(true);
            }}
            onDelete={handleDelete}
            onAdd={() => {
              setEditingBlog(null);
              setShowForm(true);
            }}
          />
        </>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Delete Blog"
        description="This will permanently delete the selected blog post and its image."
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

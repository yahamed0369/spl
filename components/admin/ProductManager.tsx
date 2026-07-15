"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CloudinaryUpload } from "@/components/CloudinaryUpload";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { X, Edit, Trash2, Plus } from "lucide-react";
import { generateSlug } from "@/lib/slug-generator";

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
  sku: string;
  price: number;
  stock: number;
  description?: string;
  images: string[];
  isFeatured: boolean;
  categoryId: string;
  category?: Category;
}

interface ProductFormProps {
  onClose: () => void;
  onSuccess: () => void;
  editingProduct?: Product | null;
  categories: Category[];
}

export function ProductForm({
  onClose,
  onSuccess,
  editingProduct,
  categories,
}: ProductFormProps) {
  const normalizeId = (id: any) => {
    if (id === null || id === undefined) return "";
    if (typeof id === "string") return id;
    if (typeof id === "object") {
      if ("$oid" in id) return String(id.$oid);
      if ("_id" in id) return String(id._id);
      if ("id" in id) return String(id.id);
      try {
        return String(id);
      } catch {
        return "";
      }
    }
    return String(id);
  };
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    sku: "",
    price: "",
    stock: "",
    description: "",
    images: [] as string[],
    isFeatured: false,
    categoryId: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        slug: editingProduct.slug,
        sku: editingProduct.sku || "",
        price: editingProduct.price.toString(),
        stock: editingProduct.stock.toString(),
        description: editingProduct.description || "",
        images: editingProduct.images || [],
        isFeatured: editingProduct.isFeatured || false,
        categoryId: normalizeId(
          editingProduct.categoryId ||
            (editingProduct as any).category_id ||
            editingProduct.category?.id ||
            (editingProduct.category as any)?._id,
        ),
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        categoryId: "",
      }));
    }
  }, [editingProduct, categories]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name,
      slug: generateSlug(name),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = editingProduct ? "PUT" : "POST";
      const url = editingProduct
        ? `/api/admin/products/${editingProduct.id}`
        : `/api/admin/products`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "An error occurred");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
          {editingProduct ? "Edit Product" : "Add New Product"}
        </h3>
        <button onClick={onClose}>
          <X className="w-5 h-5" />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleNameChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label>Slug</Label>
          <div className="p-2 bg-gray-100 border rounded-md text-sm text-gray-500">
            {formData.slug || "Auto-generated from name"}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sku">SKU</Label>
          <Input
            id="sku"
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="price">Price</Label>
            <Input
              id="price"
              name="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock">Stock</Label>
            <Input
              id="stock"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="categoryId">Category</Label>
          <Select
            key={`${formData.categoryId}-${categories.length}`}
            value={formData.categoryId}
            name="categoryId"
            onValueChange={(val) =>
              setFormData((prev) => ({ ...prev, categoryId: val }))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem
                  key={normalizeId(cat.id)}
                  value={normalizeId(cat.id)}
                >
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>Product Images</Label>
          <div className="space-y-4">
            <CloudinaryUpload
              onUploadSuccess={(url) =>
                setFormData((prev) => ({
                  ...prev,
                  images: [...prev.images, url],
                }))
              }
              folder="products"
              loading={loading}
            />
            <div className="flex gap-4 flex-wrap">
              {formData.images.map((url, index) => (
                <div
                  key={index}
                  className="relative w-20 h-20 rounded border group"
                >
                  <img
                    src={url}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        images: prev.images.filter((_, i) => i !== index),
                      }))
                    }
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isFeatured"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <Label htmlFor="isFeatured" className="cursor-pointer">
            Featured Product
          </Label>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : editingProduct ? "Update" : "Create"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function ProductList({
  products,
  onEdit,
  onDelete,
  onAdd,
}: ProductListProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Products</h2>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500">No products found</p>
      ) : (
        <div className="grid gap-4">
          {products.map((product) => (
            <Card key={product.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    {product.isFeatured && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{product.slug}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span
                      style={{
                        fontFamily: "'Noto Sans Bengali', sans-serif",
                      }}
                      className="font-medium"
                    >
                      ৳{product.price.toFixed(2)}
                    </span>
                    <span className="text-gray-500">
                      Stock: {product.stock} (SKU: {product.sku})
                    </span>
                    {product.category && (
                      <span className="text-gray-500">
                        Category: {product.category.name}
                      </span>
                    )}
                  </div>
                  {product.description && (
                    <p className="text-sm text-gray-400 mt-2">
                      {product.description.substring(0, 100)}...
                    </p>
                  )}
                  {product.images && product.images.length > 0 && (
                    <div className="mt-2">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded border"
                      />
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(product)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

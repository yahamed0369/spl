"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CloudinaryUpload } from "@/components/CloudinaryUpload";
import { X, Edit, Trash2, Plus } from "lucide-react";
import { generateSlug } from "@/lib/slug-generator";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

interface CategoryFormProps {
  onClose: () => void;
  onSuccess: () => void;
  editingCategory?: Category | null;
}

export function CategoryForm({
  onClose,
  onSuccess,
  editingCategory,
}: CategoryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
  });
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingCategory) {
      setFormData({
        name: editingCategory.name,
        description: editingCategory.description || "",
        image: editingCategory.image || "",
      });
      setSlug(editingCategory.slug);
    }
  }, [editingCategory]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({ ...prev, name }));
    // Auto-generate slug from name
    if (!editingCategory) {
      setSlug(generateSlug(name));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = editingCategory ? "PUT" : "POST";
      const url = editingCategory
        ? `/api/admin/categories/${editingCategory.id}`
        : `/api/admin/categories`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          slug: slug,
          description: formData.description,
          image: formData.image,
        }),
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
          {editingCategory ? "Edit Category" : "Add New Category"}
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
          <Label htmlFor="name">Category Name *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleNameChange}
            placeholder="e.g., Fresh Fish"
            required
          />
        </div>

        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
          <p className="text-sm">
            <strong>Slug:</strong>{" "}
            <span className="text-blue-700 font-mono">{slug}</span>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Auto-generated from category name (URL-friendly)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="What is this category for?"
            className="w-full border rounded-md p-2"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image">Category Image</Label>
          <div className="flex gap-4 items-center">
            <CloudinaryUpload
              onUploadSuccess={(url) =>
                setFormData((prev) => ({ ...prev, image: url }))
              }
              folder="categories"
              loading={loading}
            />
            {formData.image && (
              <div className="relative w-20 h-20 rounded border">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            )}
          </div>
          {formData.image && (
            <p className="text-xs text-gray-500 mt-2 truncate">
              {formData.image}
            </p>
          )}
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            disabled={
              loading || !formData.name || (!editingCategory && !formData.image)
            }
          >
            {loading ? "Saving..." : editingCategory ? "Update" : "Create"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

interface CategoryListProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function CategoryList({
  categories,
  onEdit,
  onDelete,
  onAdd,
}: CategoryListProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Categories</h2>
      </div>

      <div className="grid gap-4">
        {categories.length === 0 ? (
          <p className="text-gray-500">No categories found</p>
        ) : (
          categories.map((category) => (
            <Card key={category.id} className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg capitalize">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500">{category.slug}</p>
                  {category.description && (
                    <p className="text-sm text-gray-400 mt-1">
                      {category.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(category)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(category.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

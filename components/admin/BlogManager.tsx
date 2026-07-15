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

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image?: string;
  published: boolean;
  categoryId: string;
  category?: Category;
}

interface BlogFormProps {
  onClose: () => void;
  onSuccess: () => void;
  editingBlog?: Blog | null;
  categories: Category[];
}

export function BlogForm({
  onClose,
  onSuccess,
  editingBlog,
  categories,
}: BlogFormProps) {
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
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    image: "",
    published: false,
    categoryId: "",
  });
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBlog) {
      setFormData({
        title: editingBlog.title,
        slug: editingBlog.slug,
        content: editingBlog.content,
        excerpt: editingBlog.excerpt || "",
        image: editingBlog.image || "",
        published: editingBlog.published,
        categoryId: normalizeId(
          editingBlog.categoryId ||
            (editingBlog as any).category_id ||
            editingBlog.category?.id ||
            (editingBlog.category as any)?._id,
        ),
      });
      setSlug(editingBlog.slug);
    }
  }, [editingBlog, categories]);
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({ ...prev, title }));
    if (!editingBlog) {
      setSlug(generateSlug(title));
    }
  };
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = editingBlog ? "PUT" : "POST";
      const url = editingBlog
        ? `/api/admin/blogs/${editingBlog.id}`
        : `/api/admin/blogs`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, slug }),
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
          {editingBlog ? "Edit Blog" : "Add New Blog"}
        </h3>
        <button onClick={onClose}>
          <X className="w-5 h-5" />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 space-x-1 max-h-96 overflow-y-auto"
      >
        <div className="space-y-2 px-2">
          <Label htmlFor="title">Blog Title *</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleTitleChange}
            placeholder="Enter blog title"
            required
          />
        </div>

        <div className="p-3 bg-blue-50 border border-blue-200 rounded mx-2">
          <p className="text-sm">
            <strong>Slug:</strong>{" "}
            <span className="text-blue-700 font-mono">{slug}</span>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Auto-generated from title (URL-friendly)
          </p>
        </div>

        <div className="space-y-2 px-2">
          <Label htmlFor="categoryId">Category *</Label>
          <Select
            key={`${formData.categoryId}-${categories.length}`}
            value={formData.categoryId}
            name="categoryId"
            onValueChange={(val: string) =>
              setFormData((prev) => ({ ...prev, categoryId: val }))
            }
          >
            <SelectTrigger aria-label="Category" className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent className="w-full">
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

        <div className="space-y-2 px-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Brief summary of the blog post"
            className="w-full border rounded-md p-2"
            rows={2}
          />
        </div>

        <div className="space-y-2 px-2">
          <Label htmlFor="content">Content *</Label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your blog content here"
            className="w-full border rounded-md p-2"
            rows={4}
            required
          />
        </div>

        <div className="space-y-2 px-2">
          <Label htmlFor="image">Blog Image *</Label>
          <div className="flex gap-4 items-center">
            <CloudinaryUpload
              onUploadSuccess={(url) =>
                setFormData((prev) => ({ ...prev, image: url }))
              }
              folder="blog"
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

        <div className="space-y-2 px-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="published"
              name="published"
              checked={formData.published}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <Label htmlFor="published" className="cursor-pointer">
              Publish this blog
            </Label>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            disabled={
              loading ||
              !formData.title ||
              !slug ||
              !formData.content ||
              (!editingBlog && !formData.image)
            }
          >
            {loading ? "Saving..." : editingBlog ? "Update" : "Create"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}

interface BlogListProps {
  blogs: Blog[];
  onEdit: (blog: Blog) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function BlogList({ blogs, onEdit, onDelete, onAdd }: BlogListProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Blogs</h2>
      </div>

      {blogs.length === 0 ? (
        <p className="text-gray-500">No blogs found</p>
      ) : (
        <div className="grid gap-4">
          {blogs.map((blog) => (
            <Card key={blog.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{blog.title}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        blog.published
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {blog.published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{blog.slug}</p>
                  {blog.category && (
                    <span className="text-sm text-gray-500">
                      Category: {blog.category.name}
                    </span>
                  )}
                  {blog.excerpt && (
                    <p className="text-sm text-gray-400 mt-2">
                      {blog.excerpt.substring(0, 100)}...
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(blog)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(blog.id)}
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

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";
import { generateSlug } from "@/lib/slug-generator";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper to extract public_id from Cloudinary URL
function extractPublicIdFromUrl(url: string): string | null {
  try {
    // URL examples:
    // https://res.cloudinary.com/<cloud>/image/upload/v12345/folder/sub/filename.jpg
    // https://res.cloudinary.com/<cloud>/image/upload/c_fill,w_400/folder/filename.png
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split("/").filter(Boolean);
    const uploadIndex = pathParts.indexOf("upload");
    let partsAfterUpload =
      uploadIndex !== -1 ? pathParts.slice(uploadIndex + 1) : pathParts;

    // Remove version segments (v12345) and transformation segments (contain commas or '='), keep the folder + file parts
    partsAfterUpload = partsAfterUpload.filter(
      (p) => !/^v\d+/.test(p) && !p.includes(",") && !p.includes("="),
    );

    if (partsAfterUpload.length === 0) return null;

    const publicIdWithExt = partsAfterUpload.join("/");
    const lastDot = publicIdWithExt.lastIndexOf(".");
    const publicId =
      lastDot === -1 ? publicIdWithExt : publicIdWithExt.substring(0, lastDot);
    return publicId;
  } catch (error) {
    console.error("Failed to parse Cloudinary URL:", error);
  }
  return null;
}

// PUT update category
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;
    const body = await request.json();
    const { name, description, image } = body;

    // Get current category to check if name changed
    const currentCategory = await db.category.findUnique({
      where: { id },
    });

    if (!currentCategory) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }

    // Generate slug from name if name is being updated
    let newSlug = currentCategory.slug;
    if (name && name !== currentCategory.name) {
      newSlug = generateSlug(name);

      // Check if new slug already exists
      const existingCategory = await db.category.findUnique({
        where: { slug: newSlug },
      });

      if (existingCategory && existingCategory.id !== id) {
        return NextResponse.json(
          {
            error: `A category with the name "${name}" already exists. Please use a different name.`,
          },
          { status: 400 },
        );
      }
    }

    const category = await db.category.update({
      where: { id },
      data: {
        name: name || undefined,
        description: description || undefined,
        image: image || undefined,
        slug: newSlug,
      },
    });

    return NextResponse.json(category);
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }
    console.error("Update category error:", error);
    return NextResponse.json(
      { error: "Failed to update category" },
      { status: 500 },
    );
  }
}

// DELETE category
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;

    // Fetch category to get image
    const category = await db.category.findUnique({
      where: { id },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }

    // Delete image from Cloudinary if it exists
    if (category.image) {
      try {
        const publicId = extractPublicIdFromUrl(category.image);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      } catch (err: any) {
        // Log error but continue with category deletion
        console.error("Failed to delete image from Cloudinary:", err.message);
      }
    }

    // Delete category
    await db.category.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 500 },
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";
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

// PUT update blog
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;
    const body = await request.json();
    const { title, content, excerpt, image, slug, published, categoryId } =
      body;

    const blog = await db.blog.update({
      where: { id },
      data: {
        title: title || undefined,
        content: content || undefined,
        excerpt: excerpt || undefined,
        image: image || undefined,
        slug: slug || undefined,
        published: published !== undefined ? published : undefined,
        categoryId: categoryId || undefined,
      },
      include: { category: true },
    });

    return NextResponse.json(blog);
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Blog slug already exists" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Failed to update blog" },
      { status: 500 },
    );
  }
}

// DELETE blog
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;

    // Fetch blog to get image
    const blog = await db.blog.findUnique({
      where: { id },
    });

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Delete image from Cloudinary if it exists
    if (blog.image) {
      try {
        const publicId = extractPublicIdFromUrl(blog.image);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      } catch (err: any) {
        console.error("Failed to delete image from Cloudinary:", err.message);
      }
    }

    // Delete blog
    await db.blog.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Failed to delete blog" },
      { status: 500 },
    );
  }
}

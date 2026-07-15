import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";

// GET all blogs
export async function GET() {
  try {
    const blogs = await db.blog.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    });

    return NextResponse.json(blogs);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch blogs" },
      { status: 500 },
    );
  }
}

// POST create blog
export async function POST(request: NextRequest) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const body = await request.json();
    const { title, content, excerpt, image, slug, published, categoryId } =
      body;

    if (!title || !slug || !content || !categoryId) {
      return NextResponse.json(
        { error: "Title, slug, content, and categoryId are required" },
        { status: 400 },
      );
    }

    const blog = await db.blog.create({
      data: {
        title,
        content,
        excerpt: excerpt || "",
        image: image || null,
        slug,
        published: published || false,
        categoryId,
      },
      include: { category: true },
    });

    return NextResponse.json(blog, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Blog slug already exists" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Failed to create blog" },
      { status: 500 },
    );
  }
}

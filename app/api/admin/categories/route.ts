import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";
import { generateSlug } from "@/lib/slug-generator";
// GET all categories
export async function GET() {
  try {
    const categories = await db.category.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        products: { select: { id: true } },
        blogs: { select: { id: true } },
      },
    });

    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 },
    );
  }
}

// POST create category
export async function POST(request: NextRequest) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const body = await request.json();
    const { name, description, image } = body;

    if (!name) {
      return NextResponse.json(
        { error: "Category name is required" },
        { status: 400 },
      );
    }

    if (!image) {
      return NextResponse.json(
        { error: "Category image is required" },
        { status: 400 },
      );
    }

    // Generate slug from name
    const slug = generateSlug(name);

    // Check if slug already exists
    const existingCategory = await db.category.findUnique({
      where: { slug },
    });

    if (existingCategory) {
      return NextResponse.json(
        {
          error: `A category with the name "${name}" already exists. Please use a different name.`,
        },
        { status: 400 },
      );
    }

    const category = await db.category.create({
      data: {
        name,
        description: description || "",
        image: image || null,
        slug,
      },
    });
    return NextResponse.json(category, { status: 201 });
  } catch (error: any) {
    console.error("Create category error:", error);
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 },
    );
  }
}

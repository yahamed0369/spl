import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";

// GET all products
export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

// POST create product
export async function POST(request: NextRequest) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const body = await request.json();
    const {
      name,
      description,
      price,
      images,
      slug,
      stock,
      categoryId,
      sku,
      isFeatured,
    } = body;

    if (!name || !slug || !categoryId || price === undefined || !sku) {
      return NextResponse.json(
        { error: "Name, slug, sku, price, and categoryId are required" },
        { status: 400 },
      );
    }

    const product = await db.product.create({
      data: {
        name,
        description: description || "",
        price: parseFloat(price),
        images: images || [],
        slug,
        sku,
        stock: parseInt(stock) || 0,
        isFeatured: isFeatured || false,
        categoryId,
      },
      include: { category: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      const target = error.meta?.target;
      if (target && (target === "sku" || target.includes("sku"))) {
        return NextResponse.json(
          { error: "Product SKU already exists" },
          { status: 400 },
        );
      }
      return NextResponse.json(
        { error: "Product slug already exists" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}

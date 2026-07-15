import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const product = await db.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;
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

    const product = await db.product.update({
      where: { id },
      data: {
        name,
        description,
        price: parseFloat(price),
        images,
        slug,
        sku,
        stock: parseInt(stock),
        isFeatured,
        categoryId,
      },
    });

    return NextResponse.json(product);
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
      { error: "Failed to update product" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;

  try {
    const { id } = await params;
    console.log("Deleting product with ID:", id);
    await db.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Product deleted" });
  } catch (error) {
    console.log("Delete product error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 },
    );
  }
}

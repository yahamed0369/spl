import { db } from "@/lib/prisma";
import ProductDetailsClient from "@/components/ProductDetailsClient";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  // Fetch the actual product by its dynamic ID
  const product = await db.product.findUnique({
    where: { id: resolvedParams.id },
    select: {
      category: true,
      reviews: true,
      description: true,
      id: true,
      images: true,
      name: true,
      price: true,
      stock: true,
      sku: true,
    },
  });

  if (!product) {
    notFound();
  }

  // Decimal serialization bypasses Client Component object restrictions
  const serializedProduct = {
    ...product,
    price: Number(product.price),
  };

  // Load few product based on current product category, excluding the current product itself

  const relatedItems = await db.product.findMany({
    where: {
      id: { not: resolvedParams.id },
      categoryId: product.category.id,
    },
    take: 4,
  });

  const serializedRelatedItems = relatedItems.map((item) => ({
    ...item,
    price: Number(item.price),
  }));

  return (
    <ProductDetailsClient
      product={serializedProduct}
      relatedItems={serializedRelatedItems}
    />
  );
}

import { db } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const searchParamsResolved = await searchParams;
  const query = searchParamsResolved.q || "";
  // find products that match the search query in name or description
  const products = await db.product.findMany({
    where: {
      OR: [
        { name: { contains: query as string, mode: "insensitive" } },
        { description: { contains: query as string, mode: "insensitive" } },
      ],
    },
  });
  // if no products found, return a message
  if (products.length === 0) {
    return (
      <div className="container mx-auto py-12 px-4">
        <h1 className="text-2xl font-bold mb-4">
          No products found for "{query}"
        </h1>
        <p className="text-gray-600">Try searching for something else.</p>
      </div>
    );
  }
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8">Search results for "{query}"</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default page;

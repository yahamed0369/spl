import SectionBanner from "@/components/SectionBanner";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;

  // ✅ page
  const pageNumber =
    typeof params.page === "string" ? parseInt(params.page) : 1;

  const pageSize = 12;
  const skip = (pageNumber - 1) * pageSize;

  // ✅ category
  const category =
    typeof params.category === "string" ? params.category : undefined;

  // ✅ build where condition dynamically
  const whereCondition = category
    ? {
        category: {
          slug: category, // adjust based on your schema
        },
      }
    : {};

  // ✅ fetch products
  const products = await db.product.findMany({
    where: whereCondition,
    take: pageSize,
    skip,
    orderBy: {
      createdAt: "desc",
    },
  });

  // ✅ count with same filter
  const totalProducts = await db.product.count({
    where: whereCondition,
  });

  const totalPages = Math.ceil(totalProducts / pageSize);

  // ✅ helper to build URL (keeps category if exists)
  const buildUrl = (page: number) => {
    const query = new URLSearchParams();

    query.set("page", page.toString());

    if (category) {
      query.set("category", category);
    }

    return `/products?${query.toString()}`;
  };

  return (
    <>
      <SectionBanner title="Products">
        <h1>Products</h1>
      </SectionBanner>

      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                price: Number(product.price),
              }}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {pageNumber > 1 && (
              <Link
                href={buildUrl(pageNumber - 1)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Previous
              </Link>
            )}

            <span className="px-4 py-2 text-gray-600">
              Page {pageNumber} of {totalPages}
            </span>

            {pageNumber < totalPages && (
              <Link
                href={buildUrl(pageNumber + 1)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Next
              </Link>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default page;

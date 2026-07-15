import Link from "next/link";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  description: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  sku: string;
  price: number;
  stock: number;
  images: string[];
  isFeatured: boolean;
  categoryId: string;
}

interface FeaturedProductsProps {
  products: Product[];
}

const FeaturedProducts = ({ products }: FeaturedProductsProps) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-center mb-12">
          Featured Products
        </h2>

        {products.length > 0 ? (
          <>
            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product as any} />
              ))}
            </div>

            {/* Show More */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/products"
                className="px-6 py-2 border border-gray-800 text-blue-500 text-sm rounded hover:bg-gray-800 hover:text-white transition"
              >
                Show More
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">No products found</p>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;

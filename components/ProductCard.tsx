"use client";

import Link from "next/link";
import { useShop } from "@/components/ShopContext";

interface Product {
  id: string;
  name: string;
  price: number | string;
  images: string[];
  imageUrl?: string;
  stock: number;
}

const ProductCard = ({ product }: { product: Product }) => {
  const { cartItems, wishlistItems, addToCart, addToWishlist } = useShop();

  const isInCart = cartItems.some((item) => item.id === product.id);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  return (
    <div className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 mb-4">
        <Link href={`/products/${product.id}`}>
          {product.images?.[0] || product.imageUrl ? (
            <img
              src={product.images?.[0] || product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover object-center 
              scale-100 md:group-hover:scale-105 
              transition-transform duration-300"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </Link>

        {/* Actions Overlay */}
        <div
          className="
          absolute inset-0 flex items-center justify-center gap-4 
          bg-black/20 
          opacity-100 md:opacity-0 
          md:group-hover:opacity-100 
          transition-opacity duration-300 z-10
        "
        >
          {/* View */}
          <div className="relative flex flex-col items-center group/tooltip">
            <Link
              href={`/products/${product.id}`}
              className="rounded-full bg-white p-2 text-gray-900 
              hover:bg-gray-100 active:bg-gray-200 
              hover:text-blue-600 transition-colors shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </Link>
            <span
              className="hidden md:block absolute bottom-full mb-2 
              opacity-100 md:opacity-0 md:group-hover/tooltip:opacity-100 
              transition-opacity bg-gray-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none"
            >
              View Details
            </span>
          </div>

          {/* Add to Cart */}
          <div className="relative flex flex-col items-center group/tooltip">
            <button
              disabled={isInCart}
              className={`rounded-full cursor-pointer p-2 transition-all duration-300 shadow-sm ${
                isInCart
                  ? "bg-green-600 text-white scale-110"
                  : "bg-white text-gray-900 hover:bg-gray-100 active:bg-gray-200 hover:text-blue-600"
              }`}
              onClick={() => {
                if (!isInCart) {
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    img: product.images?.[0] || product.imageUrl || "",
                    stock: product.stock,
                  });
                }
              }}
            >
              {isInCart ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              )}
            </button>
            <span
              className="absolute hidden md:block bottom-full mb-2 
              opacity-100 md:opacity-0 md:group-hover/tooltip:opacity-100 
              transition-opacity bg-gray-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none"
            >
              {isInCart ? "Added to Cart" : "Add to Cart"}
            </span>
          </div>

          {/* Wishlist */}
          <div className="relative flex flex-col items-center group/tooltip">
            <button
              disabled={isInWishlist}
              className={`rounded-full cursor-pointer p-2 transition-all duration-300 shadow-sm ${
                isInWishlist
                  ? "bg-red-600 text-white scale-110"
                  : "bg-white text-gray-900 hover:bg-gray-100 active:bg-gray-200 hover:text-red-600"
              }`}
              onClick={() => {
                if (!isInWishlist) {
                  addToWishlist({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    img: product.images?.[0] || product.imageUrl || "",
                    stock: product.stock,
                  });
                }
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={isInWishlist ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
            <span
              className="absolute hidden md:block bottom-full mb-2 
              opacity-100 md:opacity-0 md:group-hover/tooltip:opacity-100 
              transition-opacity bg-gray-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none"
            >
              {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
            </span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <h3 className="text-lg font-medium text-gray-900">
        <Link href={`/products/${product.id}`}>{product.name}</Link>
      </h3>

      <div className="flex items-center gap-3">
        <span
          className="font-bold text-gray-800"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          ৳ {Number(product.price).toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;

"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import {
  Star,
  Facebook,
  Twitter,
  Linkedin,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import Link from "next/link";
import ProductTabs from "@/components/ProductTabs";
import { useShop } from "@/components/ShopContext";
import {
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  EmailShareButton,
  EmailIcon,
  XShareButton,
  XIcon,
} from "react-share";

interface ProductDetailsClientProps {
  product: any;
  relatedItems: any[];
}

const ProductDetailsClient = ({
  product,
  relatedItems,
}: ProductDetailsClientProps) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const { addToCart } = useShop();
  // Fallback to placeholder if the database product has no images yet
  const images =
    product?.images?.length > 0
      ? product.images
      : [
          product?.image || "/api/placeholder/400/400",
          "/api/placeholder/400/400",
          "/api/placeholder/400/400",
          "/api/placeholder/400/400",
        ];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        img: images[0],
        stock: product.stock,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Breadcrumb */}
      <nav className="bg-[#FAF7F2] py-4 px-6 md:px-20 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-black">
          Shop
        </Link>
        <ChevronRight size={14} />
        <span className="font-medium text-black">{product?.name}</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* LEFT: Image Gallery */}
          <div className="space-y-6">
            <div className="bg-[#FAF7F2] rounded-xl flex items-center justify-center p-8 aspect-square">
              <img
                src={images[activeImg]}
                alt={product?.name || "Product Image"}
                className="max-h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`bg-[#FAF7F2] p-2 rounded-lg border-2 transition-all ${
                    activeImg === idx
                      ? "border-orange-400"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumb ${idx}`}
                    className="w-full grayscale hover:grayscale-0"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-semibold text-gray-900">
              {product?.name}
            </h1>
            <p className="text-3xl font-bold text-gray-500">
              ৳ {Number(product?.price || 0).toLocaleString()}
            </p>

            <div className="flex items-center gap-4">
              <div className="flex text-yellow-400">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
                <Star size={18} className="text-gray-300" />
              </div>
              <div className="h-6 w-px bg-gray-300"></div>
              <span className="text-gray-400 text-sm">5 Customer Reviews</span>
            </div>

            <p className="text-gray-500 leading-relaxed max-w-lg">
              {product?.description ||
                "No description available for this product."}
            </p>

            <div className="space-y-1 text-sm">
              <p>
                <span className="text-gray-400">CATEGORY:</span>{" "}
                <span className="text-cyan-500 ml-2 uppercase">
                  {product?.category.name || "Uncategorized"}
                </span>
              </p>
              <p>
                <span className="text-gray-400">SKU:</span>{" "}
                <span className="ml-2 uppercase">
                  {product?.sku || product?.id?.substring(0, 8)}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center border border-gray-300 rounded-lg h-14">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-medium w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-50"
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 min-w-40 cursor-pointer border border-black rounded-lg h-14 font-medium hover:bg-black hover:text-white transition-colors uppercase tracking-wider"
                disabled={quantity < 1 || quantity > product.stock}
              >
                Add To Cart
              </button>
            </div>

            <div className="flex gap-5 pt-4 text-gray-600 border-t border-gray-100 mt-4">
              <FacebookShareButton
                url={`${process.env.NEXT_PUBLIC_BASE_URL}/products/${product?.id}`}
                aria-label="Share this page on Facebook"
              >
                <FacebookIcon size={32} round />
              </FacebookShareButton>
              <LinkedinShareButton
                title="Share on LinkedIn"
                summary="Quick summary"
                source={`${process.env.NEXT_PUBLIC_BASE_URL}`}
                url={`${process.env.NEXT_PUBLIC_BASE_URL}/products/${product?.id}`}
                aria-label="Share on LinkedIn"
              >
                <LinkedinIcon size={32} round />
              </LinkedinShareButton>
              <EmailShareButton
                subject="Take a look"
                body="Thought you might like this:"
                url={`${process.env.NEXT_PUBLIC_BASE_URL}/products/${product?.id}`}
                aria-label="Share by email"
              >
                <EmailIcon size={32} round />
              </EmailShareButton>
              <XShareButton
                title="Read this next"
                via="reactshare"
                hashtags={["react", "share"]}
                url={`${process.env.NEXT_PUBLIC_BASE_URL}/products/${product?.id}`}
                aria-label="Share on X"
              >
                <XIcon size={32} round />
              </XShareButton>
            </div>
          </div>
        </div>

        <ProductTabs description={product?.description || ""} />

        {/* Related Products */}
        {relatedItems && relatedItems.length > 0 && (
          <section className="mt-32">
            <h2 className="text-3xl font-semibold text-center mb-16">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedItems.map((item: any) => (
                <div key={item.id}>
                  <ProductCard product={item} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailsClient;

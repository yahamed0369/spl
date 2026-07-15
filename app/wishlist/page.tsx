"use client";
import { Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import SectionBanner from "@/components/SectionBanner";
import { useShop } from "@/components/ShopContext";

const WishlistPage = () => {
  const {
    wishlistItems,
    removeFromWishlist,
    clearWishlist,
    addAllWishlistToCart,
  } = useShop();

  return (
    <>
      <SectionBanner title="Wishlist">
        <h1>Wishlist</h1>
      </SectionBanner>
      <div className="max-w-5xl mx-auto p-8 bg-white min-h-screen">
        <div className="overflow-hidden border-none">
          <Table>
            <TableHeader className="bg-[#FAF3E7] hover:bg-[#FAF3E7] border-none">
              <TableRow className="border-none">
                <TableHead className="text-[#333] font-bold py-3 px-10 text-lg">
                  Product
                </TableHead>
                <TableHead className="text-[#333] font-bold text-center text-lg">
                  Price
                </TableHead>
                <TableHead className="text-[#333] font-bold text-center text-lg">
                  Quantity
                </TableHead>
                <TableHead className="text-[#333] font-bold text-right pr-16 text-lg">
                  Total
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {wishlistItems.map((item) => (
                <TableRow
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell className="py-4 px-8">
                    <div className="flex items-center gap-6">
                      <div className="border border-gray-200 rounded-xl p-1 bg-white shadow-sm shrink-0">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </div>
                      <span className="text-[#888] font-medium text-lg leading-snug max-w-50">
                        {item.name}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="text-center text-[#999] text-lg font-medium">
                    ৳ {item.price.toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-center">
                      <span className="text-lg font-medium">1</span>
                    </div>
                  </TableCell>

                  <TableCell className="text-right pr-4">
                    <div className="flex items-center justify-end gap-8">
                      <span className="font-semibold text-gray-800 text-xl">
                        ৳ {item.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="text-[#29A0D3] hover:text-red-500 transition-colors p-2 cursor-pointer"
                      >
                        <Trash2
                          size={24}
                          fill="currentColor"
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {wishlistItems.length === 0 && (
            <div className="py-20 text-center text-gray-400 text-xl font-light italic">
              Your wish list is currently empty.
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {wishlistItems.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center mt-12 gap-4">
            <Button
              variant="outline"
              onClick={clearWishlist}
              className="rounded-md border-[#29A0D3] text-[#29A0D3] hover:bg-sky-50 px-6 py-4 capitalize font-semibold text-sm  transition-all cursor-pointer"
            >
              Clear Wish List
            </Button>

            <Button
              onClick={addAllWishlistToCart}
              className="rounded-md bg-[#29A0D3] hover:bg-[#238db9] text-white px-6 py-4 capitalize font-semibold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Add All To Cart
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default WishlistPage;

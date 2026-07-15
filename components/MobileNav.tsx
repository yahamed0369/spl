"use client";

import { useRouter } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";

type Category = {
  id: string;
  name: string;
  slug: string;
};

export default function MobileNav() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [showCategories, setShowCategories] = useState(false);

  // fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button>
          <Menu className="w-5 h-5 cursor-pointer hover:text-blue-600" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-52" align="start">
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => router.push("/")}>
            Home
          </DropdownMenuItem>

          <DropdownMenuItem onSelect={() => router.push("/about")}>
            About
          </DropdownMenuItem>

          {/* Products with expandable categories */}
          <div>
            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault(); // prevent closing menu
                setShowCategories((prev) => !prev);
              }}
              className="flex items-center justify-between cursor-pointer"
            >
              Products
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  showCategories ? "rotate-180" : ""
                }`}
              />
            </DropdownMenuItem>

            {showCategories && (
              <div className="ml-3 border-l pl-2">
                {/* View all products */}
                <DropdownMenuItem onSelect={() => router.push("/products")}>
                  All Products
                </DropdownMenuItem>

                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <DropdownMenuItem
                      key={cat.id}
                      onSelect={() =>
                        router.push(`/products?category=${cat.slug}`)
                      }
                    >
                      {cat.name}
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="px-2 py-1 text-xs text-gray-400">
                    No categories
                  </div>
                )}
              </div>
            )}
          </div>

          <DropdownMenuItem onSelect={() => router.push("/blog")}>
            Blog
          </DropdownMenuItem>

          <DropdownMenuItem onSelect={() => router.push("/contact")}>
            Contact
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import {
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  Home,
  Folder,
  BookOpen,
  ShoppingCart,
  ImagePlus,
  Mail,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Check admin access
  useEffect(() => {
    if (status !== "loading" && status === "unauthenticated") {
      router.push("/signin");
    } else if (
      status === "authenticated" &&
      session &&
      session.user.role !== "ADMIN"
    ) {
      router.push("/");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (
    status === "unauthenticated" ||
    !session ||
    session.user.role !== "ADMIN"
  ) {
    return null;
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: Home },
    { href: "/admin/category", label: "Categories", icon: Folder },
    { href: "/admin/product", label: "Products", icon: ShoppingCart },
    { href: "/admin/blog", label: "Blogs", icon: BookOpen },
    { href: "/admin/message", label: "Messages", icon: Mail },
    { href: "/admin/slider-image", label: "Slider Images", icon: ImagePlus },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full mx-auto bg-gray-50">
        <Sidebar>
          <SidebarHeader>
            <div className="p-6 border-b">
              <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-sm text-gray-500 mt-1">Manage your content</p>
            </div>
          </SidebarHeader>
          <SidebarContent>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <SidebarGroup key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition text-gray-700 hover:text-gray-900 font-medium"
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                </SidebarGroup>
              );
            })}
          </SidebarContent>
        </Sidebar>

        {/* Main Content */}
        <main className="flex-1 overflow-auto pb-24">
          <SidebarTrigger />
          <div className="p-8">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}

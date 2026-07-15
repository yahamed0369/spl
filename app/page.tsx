import HeroBanner from "@/components/HeroBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import BlogFeaturedSection from "@/components/BlogFeaturedSection";
import NewArrivalSection from "@/components/NewArrivalSection";
import { CategoryDisplay } from "@/components/CategoryDisplay";
import { db } from "@/lib/prisma";
export const dynamic = "force-dynamic";

export default async function Home() {
  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
    },
  });

  const featuredProducts = await db.product.findMany({
    where: { isFeatured: true },
    take: 12,
    orderBy: { createdAt: "desc" },
  });

  const blogs = await db.blog.findMany({
    where: { published: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <HeroBanner />
      <NewArrivalSection />
      <CategoryDisplay categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <BlogFeaturedSection blogs={blogs} />
    </div>
  );
}

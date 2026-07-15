import { BlogCard } from "@/components/BlogCard";
import SectionBanner from "@/components/SectionBanner";
import { db } from "@/lib/prisma";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default async function BlogGrid({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = Number((await searchParams)?.page) || 1;
  const pageSize = 6;

  const [blogs, totalCount] = await Promise.all([
    db.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    db.blog.count({ where: { published: true } }),
  ]);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <>
      <SectionBanner title="Our Blog">
        <h1>Blog</h1>
      </SectionBanner>
      <div className="container mx-auto py-12 px-4">
        {/* Responsive Grid: 1 col on mobile, 3 cols on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.length > 0 ? (
            blogs.map((post) => (
              <BlogCard
                key={post.id}
                title={post.title}
                slug={post.slug}
                description={
                  post.excerpt || post.content.substring(0, 150) + "..."
                }
                image={post.image || "/placeholder.svg"}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 py-16 text-lg">
              No blogs found. Please check back later.
            </p>
          )}
        </div>

        {/* Custom Styled Pagination */}
        {totalPages > 1 && (
          <Pagination>
            <PaginationContent className="gap-2">
              {page > 1 && (
                <PaginationItem>
                  <PaginationPrevious
                    href={`/blog?page=${page - 1}`}
                    className="bg-[#fef3e7] border-none text-slate-700 px-4"
                  />
                </PaginationItem>
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <PaginationItem key={p}>
                  <PaginationLink
                    href={`/blog?page=${p}`}
                    isActive={p === page}
                    className={
                      p === page
                        ? "bg-[#38bdf8] text-white border-none hover:bg-[#38bdf8] hover:text-white"
                        : "bg-[#fef3e7] border-none text-slate-700"
                    }
                  >
                    {p}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {page < totalPages && (
                <PaginationItem>
                  <PaginationNext
                    href={`/blog?page=${page + 1}`}
                    className="bg-[#fef3e7] border-none text-slate-700 px-4"
                  />
                </PaginationItem>
              )}
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </>
  );
}

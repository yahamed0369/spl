import SectionBanner from "@/components/SectionBanner";
import { db } from "@/lib/prisma";
import Link from "next/link";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const resolvedParams = await params;

  const blogPost = await db.blog.findUnique({
    where: { slug: resolvedParams.slug },
    select: {
      title: true,
      content: true,
      excerpt: true,
      image: true,
      published: true,
      category: {
        select: {
          name: true,
        },
      },
      slug: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  const recentPosts = await db.blog.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      id: true,
      title: true,
      slug: true,
      image: true,
    },
  });

  if (!blogPost) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold">Blog post not found</h1>
      </div>
    );
  }

  return (
    <>
      <SectionBanner title="Blog Details">
        {" "}
        <h1>blog details</h1>{" "}
      </SectionBanner>
      <div className="max-w-6xl mx-auto p-6 bg-white font-sans text-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Article Content */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden mb-8 shadow-sm">
              <img
                src={blogPost.image || undefined}
                alt={blogPost.title}
                className="w-full h-112 object-cover"
              />
            </div>

            <h1 className="text-3xl font-bold mb-6 text-[#001f3f]">
              {blogPost.title}
            </h1>

            <div className="space-y-6 text-slate-500 leading-relaxed text-sm">
              <p>{blogPost.content}</p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="bg-slate-50 p-8 rounded-lg h-fit">
            <h2 className="text-xl font-bold mb-8">Recent Posts</h2>
            <div className="space-y-6">
              {recentPosts.map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.id}
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <img
                    src={post.image || undefined}
                    alt={post.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <h3 className="text-sm font-medium leading-snug group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default page;

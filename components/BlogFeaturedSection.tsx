import Link from "next/link";
import BlogFeatureCard from "./BlogFeatureCard";

interface Blog {
  id: string;
  image: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  categoryId: string;
  title: string;
  content: string;
  excerpt: string | null;
  published: boolean;
}

interface BlogFeaturedSectionProps {
  blogs: Blog[];
}

const BlogFeaturedSection = ({ blogs }: BlogFeaturedSectionProps) => {
  return (
    <section className="bg-[#fffaf4] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-12">
          Latest Blog
        </h2>

        {blogs.length > 0 ? (
          <>
            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <BlogFeatureCard key={blog.id} blog={blog as any} />
              ))}
            </div>

            {/* Show More */}
            <div className="mt-12 flex justify-center">
              <Link
                href="/blog"
                className="px-6 py-2 border border-gray-700 text-blue-500 text-sm rounded hover:bg-gray-800  hover:text-white transition"
              >
                Show More
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">No blogs found</p>
        )}
      </div>
    </section>
  );
};

export default BlogFeaturedSection;

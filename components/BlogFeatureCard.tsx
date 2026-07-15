import Image from "next/image";
import Link from "next/link";

export type BlogFeature = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
};

const BlogFeatureCard = ({ blog }: { blog: BlogFeature }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
      {/* Image */}
      <div className="relative h-52 w-full">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col p-6">
        <div>
          <h3 className="text-base font-semibold text-gray-900 leading-snug mb-3">
            {blog.title}
          </h3>

          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            {blog.excerpt}
          </p>
        </div>

        <div>
          <Link
            href={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-white bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded transition"
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogFeatureCard;

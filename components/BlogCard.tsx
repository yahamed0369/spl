import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react"; // Optional: for the button icon

interface BlogCardProps {
  image: string;
  title: string;
  description: string;
  slug?: string;
}

export function BlogCard({ image, title, description, slug }: BlogCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-sm bg-slate-50/50 p-0">
      <div className="relative aspect-4/3 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <CardHeader className="px-2">
        <h3 className="text-xl font-bold leading-tight text-slate-900">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardHeader>
      <CardFooter className="p-2 pt-0">
        <Link href={`/blog/${slug}`} className="w-full cursor-pointer">
          <Button
            variant="default"
            className="bg-gray-700 hover:bg-gray-800 text-white rounded-md px-6 py-2 h-auto w-full cursor-pointer"
          >
            Read More <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

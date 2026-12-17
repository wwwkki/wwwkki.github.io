import SectionHeading from "@/components/legacy/SectionHeading";
import BlogCard from "@/components/legacy/BlogCard";

import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Blog"
          description="Notes on learning, technical practice, and research"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(blogPosts).map(([slug, post]) => (
            <BlogCard key={slug} slug={slug} {...post} />
          ))}
        </div>
      </div>
    </main>
  );
}

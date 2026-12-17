import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";

import { blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
            <span className="inline-flex items-center gap-1">
              <Calendar size={14} />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-600"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-gray prose-lg max-w-none">
          {post.content.split("\n").map((line, i) => {
            // Simple markdown rendering
            if (line.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="text-2xl font-bold text-gray-900 mt-10 mb-4"
                >
                  {line.replace("## ", "")}
                </h2>
              );
            }
            if (line.startsWith("### ")) {
              return (
                <h3
                  key={i}
                  className="text-xl font-semibold text-gray-900 mt-8 mb-3"
                >
                  {line.replace("### ", "")}
                </h3>
              );
            }
            if (line.startsWith("- ")) {
              return (
                <li key={i} className="text-gray-600 ml-4 mb-1">
                  {line.replace("- ", "")}
                </li>
              );
            }
            if (line.startsWith("1. ")) {
              return (
                <li key={i} className="text-gray-600 ml-4 mb-1 list-decimal">
                  {line.replace(/^\d+\.\s/, "")}
                </li>
              );
            }
            if (line.startsWith("```")) {
              return null; // Skip code block markers
            }
            if (line.startsWith("`") && line.endsWith("`") && !line.includes(" ")) {
              return (
                <code
                  key={i}
                  className="px-1.5 py-0.5 bg-gray-100 text-pink-600 rounded text-sm font-mono"
                >
                  {line.replace(/`/g, "")}
                </code>
              );
            }
            if (line.trim() === "") {
              return <br key={i} />;
            }
            return (
              <p key={i} className="text-gray-600 leading-relaxed mb-4">
                {line}
              </p>
            );
          })}
        </div>
      </article>
    </main>
  );
}

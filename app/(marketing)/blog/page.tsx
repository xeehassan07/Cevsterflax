import type { Metadata } from "next";
import { blog, blogPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Trading Guides & Market Education | Cevsterflax",
  description: blog.subtitle,
});

export default function BlogPage() {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-12 py-16 md:py-20">
          <PageHeader
            eyebrow={blog.eyebrow}
            title={blog.title}
            description={blog.subtitle}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 60}>
                <a
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col gap-4 rounded-card border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-card"
                >
                  <div className="flex items-center gap-3 text-small text-ink-muted">
                    <span className="rounded-full border border-line bg-surface-2 px-3 py-1 font-medium text-ink">
                      {post.category}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="text-h3 text-ink transition-colors group-hover:text-brand">
                    {post.title}
                  </h2>
                  <p className="text-body text-ink-muted">{post.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-small font-medium text-brand">
                    Read guide
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

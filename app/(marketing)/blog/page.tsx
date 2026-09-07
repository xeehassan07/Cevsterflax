import type { Metadata } from "next";
import { blog, blogPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Trading Guides & Market Education | Cevsterflax",
  description: blog.subtitle,
});

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(70% 90% at 18% 0%, rgba(255,255,255,0.12), transparent 60%), linear-gradient(135deg, #013F9F 0%, #0A4FC4 55%, #1D6BE0 100%)",
        }}
      >
        <Container className="relative">
          <div className="flex flex-col items-center gap-5 py-16 text-center md:py-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-white">
                {blog.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="max-w-3xl text-display text-white text-balance">
                {blog.title}
              </h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{blog.subtitle}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Guides grid */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="py-16 md:py-20">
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
    </>
  );
}

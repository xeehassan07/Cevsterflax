import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { blogPosts, site, meta, type BlogBlock } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock } from "lucide-react";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: `${post.title} | Cevsterflax`,
    description: post.description,
  });
}

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const base = site.url.replace(/\/$/, "");

const inlineLink =
  "font-medium text-brand underline underline-offset-2 transition-colors hover:text-brand-hover";

/** Renders `[label](url)` inline links inside plain-text blocks. */
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, href] = match;
      return (
        <a key={i} href={href} className={inlineLink}>
          {label}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugify(block.text)} className="scroll-mt-28 text-h3 text-ink">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="flex flex-col gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[1.125rem] leading-[1.7] text-ink">
              <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "cta":
      return (
        <div className="rounded-card bg-gradient-to-br from-brand to-brand-hover p-6 text-white md:p-8">
          <h2 className="text-h3 text-white">{block.title}</h2>
          <a
            href={block.href}
            className="mt-4 inline-flex items-center gap-2 rounded-control bg-white px-5 py-3 text-body font-semibold text-brand transition-colors hover:bg-white/90"
          >
            {block.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      );
    default:
      return (
        <p className="text-[1.125rem] leading-[1.8] text-ink">
          {renderInline(block.text)}
        </p>
      );
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const sections = post.blocks.filter(
    (b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2",
  );
  const related = blogPosts.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    inLanguage: "en",
    mainEntityOfPage: `${base}/blog/${post.slug}`,
    image: meta.ogImage,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${base}/icon.svg` },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${base}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${base}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <article className="border-b border-line bg-base">
      {/* Header */}
      <div className="border-b border-line bg-surface">
        <Container>
          <div className="flex flex-col gap-4 py-8 md:py-10">
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 text-small font-medium text-brand transition-colors hover:text-brand-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All guides
            </a>

            <div className="flex flex-wrap items-center gap-3 text-small text-ink-muted">
              <span className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 font-semibold text-brand">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden />
                {post.readingTime}
              </span>
              <span aria-hidden className="text-ink-faint">
                ·
              </span>
              <time dateTime={post.date}>{post.dateLabel}</time>
            </div>

            <h1 className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
              {post.title}
            </h1>
            <p className="text-[1.125rem] leading-[1.6] text-ink">{post.description}</p>
          </div>
        </Container>
      </div>

      {/* Body */}
      <Container>
        <div className="flex flex-col gap-8 py-12 md:py-16">
          {/* Table of contents */}
          {sections.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="rounded-card border border-line bg-surface p-6"
            >
              <p className="flex items-center gap-2 text-small font-semibold uppercase tracking-[0.14em] text-ink">
                <BookOpen className="h-4 w-4 text-brand" aria-hidden />
                In this guide
              </p>
              <ol className="mt-4 flex flex-col gap-2.5">
                {sections.map((section, i) => (
                  <li key={section.text}>
                    <a
                      href={`#${slugify(section.text)}`}
                      className="group flex items-center gap-3 text-body text-ink-muted transition-colors hover:text-brand"
                    >
                      <span className="w-6 shrink-0 text-small font-semibold text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{section.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Content */}
          <div className="flex flex-col gap-8">
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-card bg-gradient-to-br from-brand to-brand-hover p-6 text-white md:p-8">
            <h2 className="text-h3 text-white">{post.cta.title}</h2>
            <div className="mt-5">
              <Button href={post.cta.href} size="lg" variant="secondary">
                {post.cta.label}
              </Button>
            </div>
          </div>

          {/* Related guides */}
          {related.length > 0 && (
            <aside className="border-t border-line pt-8">
              <p className="text-small font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Keep reading
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <a
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
                  >
                    <span className="text-small font-medium text-brand">{r.category}</span>
                    <h3 className="text-h3 text-ink transition-colors group-hover:text-brand">
                      {r.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-small font-medium text-brand">
                      Read guide
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </a>
                ))}
              </div>
            </aside>
          )}
        </div>
      </Container>
    </article>
    </>
  );
}

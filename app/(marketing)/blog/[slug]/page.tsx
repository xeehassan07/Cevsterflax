import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, type BlogBlock } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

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

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="text-h2 text-ink">{block.text}</h2>;
    case "ul":
      return (
        <ul className="flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-body text-ink-muted">
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="text-body text-ink-muted">{block.text}</p>;
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="border-b border-line bg-base">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-6 py-16 md:py-20">
          <a
            href="/blog"
            className="inline-flex items-center gap-1.5 text-small font-medium text-brand transition-colors hover:text-brand-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All guides
          </a>

          <header className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3 text-small text-ink-muted">
              <span className="rounded-full border border-line bg-surface px-3 py-1 font-medium text-ink">
                {post.category}
              </span>
              <span>{post.readingTime}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{post.dateLabel}</time>
            </div>
            <h1 className="text-display text-ink text-balance">{post.title}</h1>
            <p className="text-body text-ink-muted">{post.description}</p>
          </header>

          <div className="flex flex-col gap-5">
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          <div className="mt-4 flex flex-col items-start gap-4 rounded-card border border-brand/20 bg-brand/5 p-6">
            <h2 className="text-h3 text-ink">{post.cta.title}</h2>
            <Button href={post.cta.href}>{post.cta.label}</Button>
          </div>
        </div>
      </Container>
    </article>
  );
}

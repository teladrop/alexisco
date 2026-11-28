import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, CalendarDays, Clock, ArrowLeft } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { NewsletterForm } from "@/src/components/forms/newsletter-form";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent } from "@/src/components/ui/card";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/src/data/blog";
import { formatDate, readingTime } from "@/src/lib/utils";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { images: [{ url: post.image }] } };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category, 3);
  const mins = readingTime(post.content);

  return (
    <PageLayout>
      {/* Hero */}
      <section className="dark-section relative h-[52vh] min-h-[380px] flex items-end overflow-hidden bg-[#082C63]">
        <Image src={post.image} alt={post.title} fill className="object-cover opacity-40" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#082C63] via-[#082C63]/50 to-transparent" />
        <div className="container-brand relative z-10 pb-14 pt-32">
          <nav className="flex items-center gap-2 text-xs text-[#93B8D8] mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="w-3 h-3" />
            <Link href="/blog" className="hover:text-white">Blog</Link><ChevronRight className="w-3 h-3" />
            <span className="text-white line-clamp-1">{post.title}</span>
          </nav>
          <Badge variant="royal" className="mb-4">{post.category}</Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#93B8D8]">
            <span>By {post.author}</span>
            <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4" />{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{mins} min read</span>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Article */}
          <AnimateIn className="lg:col-span-2">
            <article className="prose-brand" dangerouslySetInnerHTML={{ __html: mdToHtml(post.content) }} />
            <div className="mt-10 pt-8 border-t border-[#EAF4FC]">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0878D1] hover:text-[#082C63] transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </Link>
            </div>
          </AnimateIn>

          {/* Sidebar */}
          <AnimateIn delay={0.1} className="space-y-6">
            <div className="bg-[#EAF4FC] rounded-2xl p-6 border border-[#D1E4F5]">
              <h3 className="font-serif font-bold text-[#082C63] mb-4">Newsletter</h3>
              <p className="text-sm text-[#64748B] mb-4">Get tips and insights delivered to your inbox.</p>
              <NewsletterForm />
            </div>
            {related.length > 0 && (
              <div>
                <h3 className="font-serif font-bold text-[#082C63] mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex gap-3 hover:opacity-80 transition-opacity">
                      <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                        <Image src={r.image} alt={r.title} fill className="object-cover" sizes="80px" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#0878D1] mb-1">{r.category}</p>
                        <p className="text-sm font-medium text-[#14243D] group-hover:text-[#0878D1] leading-snug line-clamp-2">{r.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-[#082C63] mb-3">Need a Cleaning Service?</h3>
                <p className="text-sm text-[#64748B] mb-4">Professional cleaning for homes and businesses.</p>
                <Link href="/book-service" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0878D1] hover:text-[#082C63]">
                  Book a Service →
                </Link>
              </CardContent>
            </Card>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
}

// Minimal markdown-to-HTML for the sample content
function mdToHtml(md: string): string {
  return md
    .trim()
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    .split(/\n{2,}/)
    .map((block) => {
      if (block.startsWith('<h') || block.startsWith('<ul')) return block;
      return `<p>${block.trim()}</p>`;
    })
    .join('\n');
}

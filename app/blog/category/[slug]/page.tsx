import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { blogPosts, blogCategories } from "@/src/data/blog";
import { formatDate, readingTime } from "@/src/lib/utils";
import { CalendarDays, Clock } from "lucide-react";

function slugToCategory(slug: string) {
  return blogCategories.find((c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug);
}

export async function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.toLowerCase().replace(/[^a-z0-9]+/g, "-") }));
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = slugToCategory(slug);
  if (!cat) return {};
  return { title: `${cat} — Blog`, description: `Articles about ${cat} from the Alexis & Co team.` };
}

export default async function BlogCategoryPage({ params }: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const cat = slugToCategory(slug);
  if (!cat) notFound();

  const posts = blogPosts.filter((p) => p.category === cat);

  return (
    <PageLayout>
      <PageHero eyebrow="Blog" title={cat} description={`${posts.length} article${posts.length !== 1 ? "s" : ""} in this category.`} size="sm" />

      <section className="section-py bg-white">
        <div className="container-brand">
          {/* Category nav */}
          <AnimateIn className="mb-10">
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="secondary" size="sm"><Link href="/blog">All</Link></Button>
              {blogCategories.map((c) => {
                const s = c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                return (
                  <Button key={c} asChild variant={c === cat ? "default" : "secondary"} size="sm">
                    <Link href={`/blog/category/${s}`}>{c}</Link>
                  </Button>
                );
              })}
            </div>
          </AnimateIn>

          {posts.length > 0 ? (
            <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <AnimateInChild key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                      </div>
                      <CardContent className="p-5">
                        <Badge variant="default" className="mb-3 text-xs">{post.category}</Badge>
                        <h3 className="font-serif font-semibold text-[#082C63] text-lg leading-snug mb-2 group-hover:text-[#0878D1] transition-colors line-clamp-2">{post.title}</h3>
                        <p className="text-sm text-[#64748B] line-clamp-2 mb-4">{post.excerpt}</p>
                        <div className="flex items-center gap-3 text-xs text-[#64748B]">
                          <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" />{formatDate(post.publishedAt)}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{readingTime(post.content)} min</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimateInChild>
              ))}
            </AnimateIn>
          ) : (
            <AnimateIn>
              <div className="text-center py-20 text-[#64748B]">
                <p className="text-lg mb-4">No articles in this category yet.</p>
                <Button asChild variant="outline"><Link href="/blog">Browse All Articles</Link></Button>
              </div>
            </AnimateIn>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

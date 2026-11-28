import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { NewsletterForm } from "@/src/components/forms/newsletter-form";
import { blogPosts, blogCategories, getFeaturedPost } from "@/src/data/blog";
import { formatDate, readingTime } from "@/src/lib/utils";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Cleaning tips, home care advice and insights from the Alexis & Co team.",
};

export default function BlogPage() {
  const featured = getFeaturedPost();
  const rest = blogPosts.filter((p) => !p.featured);

  return (
    <PageLayout>
      <PageHero eyebrow="Blog & Insights" title="Insights for Cleaner Spaces and Better Living." description="Practical advice, tips and guidance from the Alexis & Co team." />

      <section className="section-py bg-white">
        <div className="container-brand">
          {/* Featured */}
          {featured && (
            <AnimateIn className="mb-16">
              <div className="eyebrow mb-3">Featured Article</div>
              <Link href={`/blog/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#F7F9FC] rounded-2xl border border-[#D1E4F5] overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-[16/10] lg:aspect-auto">
                  <Image src={featured.image} alt={featured.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:1024px) 100vw, 50vw" />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge variant="default" className="w-fit mb-4">{featured.category}</Badge>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#082C63] mb-3 group-hover:text-[#0878D1] transition-colors leading-snug">{featured.title}</h2>
                  <p className="text-[#64748B] leading-relaxed mb-5 line-clamp-3">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-[#64748B] mb-5">
                    <span className="flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{formatDate(featured.publishedAt)}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{readingTime(featured.content)} min read</span>
                  </div>
                  <span className="text-sm font-semibold text-[#0878D1] flex items-center gap-1 group-hover:gap-2 transition-all">Read Article <ArrowRight className="w-4 h-4" /></span>
                </div>
              </Link>
            </AnimateIn>
          )}

          {/* Category filter */}
          <AnimateIn className="mb-10">
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="default" size="sm"><Link href="/blog">All</Link></Button>
              {blogCategories.map((cat) => (
                <Button key={cat} asChild variant="secondary" size="sm">
                  <Link href={`/blog/category/${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{cat}</Link>
                </Button>
              ))}
            </div>
          </AnimateIn>

          {/* Grid */}
          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <AnimateInChild key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 100vw, 33vw" />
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
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-py bg-[#F7F9FC] border-t border-[#D1E4F5]">
        <div className="container-brand max-w-xl mx-auto text-center">
          <AnimateIn>
            <div className="eyebrow mb-3">Newsletter</div>
            <h2 className="font-serif text-3xl font-bold text-[#082C63] mb-3">Stay in the Know</h2>
            <p className="text-[#64748B] mb-8">Get cleaning tips, home care guides and company updates delivered to your inbox.</p>
            <NewsletterForm />
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
}

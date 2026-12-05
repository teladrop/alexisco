export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";
import { ProductCard } from "@/src/components/shop/product-card";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { getDbFeaturedProducts, getDbNewProducts } from "@/src/lib/shop-db";
import { categories } from "@/src/data/shop/categories";

export const metadata: Metadata = {
  title: "Casa Haven | Premium Home Store",
  description: "Curated home essentials — neck pillows, rugs, comfort accessories and more.",
};

const perks = [
  { icon: Truck,       title: "Nationwide Delivery", desc: "We deliver across Nigeria" },
  { icon: RotateCcw,   title: "Easy Returns",        desc: "30-day hassle-free returns" },
  { icon: ShieldCheck, title: "Secure Payments",     desc: "Powered by Paystack" },
  { icon: Headphones,  title: "Customer Support",    desc: "Here when you need us" },
];

export default async function ShopHomePage() {
  const [featured, newest] = await Promise.all([
    getDbFeaturedProducts(),
    getDbNewProducts(),
  ]);
  const cats = categories;

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-stone-900">
        <Image src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=85" alt="Casa Haven" fill className="object-cover opacity-30" priority sizes="100vw" />
        {/* On desktop: gradient covers only the left two-thirds so the right side reveals the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/95 via-stone-900/80 to-stone-900/20 hidden lg:block" />
        {/* Mobile/tablet: full overlay as before */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/60 to-transparent lg:hidden" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Desktop: two-column layout */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center lg:min-h-[88vh] lg:py-20">

            {/* Left — copy */}
            <div>
              <AnimateIn>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-6">
                  <span className="w-6 h-px bg-amber-400 inline-block" />
                  Premium Home Store
                </span>
              </AnimateIn>
              <AnimateIn delay={0.1}>
                <h1 className="font-serif text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-6">
                  Your Home,<br /><span className="text-amber-400">Beautifully<br />Lived.</span>
                </h1>
              </AnimateIn>
              <AnimateIn delay={0.2}>
                <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-md">
                  Discover curated home essentials — from ergonomic neck pillows and artisan rugs to comfort accessories designed for the way you live.
                </p>
              </AnimateIn>
              <AnimateIn delay={0.3}>
                <div className="flex flex-row gap-4">
                  <Link href="/shop/catalog" className="flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 font-bold rounded-xl hover:bg-amber-400 transition-colors text-base" style={{ color: "#1c1917" }}>
                    Shop All Products <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/shop/catalog/wooden-hangers" className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 font-semibold rounded-xl hover:bg-white/10 transition-colors text-base" style={{ color: "#ffffff" }}>
                    View Wooden Hangers
                  </Link>
                </div>
              </AnimateIn>

              {/* Social proof strip */}
              <AnimateIn delay={0.4}>
                <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/10">
                  <div className="text-center">
                    <div className="font-serif text-2xl font-bold text-white">500+</div>
                    <div className="text-xs text-stone-400 mt-0.5">Happy Customers</div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div className="text-center">
                    <div className="font-serif text-2xl font-bold text-white">4.9★</div>
                    <div className="text-xs text-stone-400 mt-0.5">Average Rating</div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div className="text-center">
                    <div className="font-serif text-2xl font-bold text-white">48h</div>
                    <div className="text-xs text-stone-400 mt-0.5">Delivery</div>
                  </div>
                </div>
              </AnimateIn>
            </div>

            {/* Right — floating product cards */}
            <AnimateIn delay={0.2} className="relative flex flex-col items-end gap-4">
              {/* Large card */}
              <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-stone-800/60 backdrop-blur-sm">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85"
                    alt="Luxury home accessories"
                    fill
                    className="object-cover"
                    sizes="380px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">Bestseller</p>
                    <p className="text-white font-semibold text-sm">Luxury Throw Cushions</p>
                  </div>
                </div>
              </div>

              {/* Small card row */}
              <div className="flex gap-4 w-full max-w-sm">
                <div className="flex-1 relative rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-stone-800/60 backdrop-blur-sm">
                  <div className="relative aspect-square">
                    <Image
                      src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=85"
                      alt="Home decor"
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5">
                      <p className="text-white font-semibold text-xs leading-tight">Artisan Rugs</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 relative rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-stone-800/60 backdrop-blur-sm">
                  <div className="relative aspect-square">
                    <Image
                      src="https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=85"
                      alt="Cozy bedroom"
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5">
                      <p className="text-white font-semibold text-xs leading-tight">Neck Pillows</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Free delivery badge */}
              <div className="absolute -left-6 top-1/3 bg-amber-500 text-stone-900 font-bold text-xs px-4 py-2 rounded-full shadow-lg -rotate-12">
                Free delivery over ₦50k
              </div>
            </AnimateIn>
          </div>

          {/* Mobile/tablet — unchanged */}
          <div className="lg:hidden max-w-2xl">
            <AnimateIn><span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-5">Premium Home Store</span></AnimateIn>
            <AnimateIn delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-6">
                Your Home,<br /><span className="text-amber-400">Beautifully Lived.</span>
              </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="text-stone-300 text-lg leading-relaxed mb-8 max-w-lg">
                Discover curated home essentials — from ergonomic neck pillows and artisan rugs to comfort accessories designed for the way you live.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop/catalog" className="flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 font-bold rounded-xl hover:bg-amber-400 transition-colors text-base" style={{ color: "#1c1917" }}>
                  Shop All Products <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/shop/catalog/wooden-hangers" className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 font-semibold rounded-xl hover:bg-white/10 transition-colors text-base" style={{ color: "#ffffff" }}>
                  View Wooden Hangers
                </Link>
              </div>
            </AnimateIn>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50">
          <div className="w-px h-10 bg-white/50 animate-pulse" />
        </div>
      </section>

      {/* Perks */}
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-stone-100">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 px-5 py-5">
                <div className="w-9 h-9 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-stone-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900 leading-tight">{title}</p>
                  <p className="text-xs text-stone-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {cats.length > 0 && (
        <section className="py-16 sm:py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Browse</p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Shop by Category</h2>
                </div>
                <Link href="/shop/catalog" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-stone-900">All categories <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </AnimateIn>
            <AnimateIn stagger className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {cats.map((cat) => (
                <AnimateInChild key={cat.slug}>
                  <Link href={`/shop/catalog/${cat.slug}`} className="group relative overflow-hidden rounded-2xl aspect-[4/3] block bg-stone-200">
                    {cat.image && <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:640px) 50vw, 33vw" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                      <h3 className="font-serif font-bold text-white text-base sm:text-lg leading-tight">{cat.name}</h3>
                      <p className="text-xs text-stone-300 mt-0.5 hidden sm:block line-clamp-1">{cat.description}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-amber-400 text-xs font-semibold group-hover:gap-2 transition-all">Shop now <ArrowRight className="w-3 h-3" /></span>
                    </div>
                  </Link>
                </AnimateInChild>
              ))}
            </AnimateIn>
          </div>
        </section>
      )}

      {/* Bestsellers */}
      {featured.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Most Loved</p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Bestsellers</h2>
                </div>
                <Link href="/shop/catalog" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-stone-900">View all <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </AnimateIn>
            <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {featured.map((p) => <AnimateInChild key={p.slug}><ProductCard product={p} /></AnimateInChild>)}
            </AnimateIn>
          </div>
        </section>
      )}

      {/* Feature banner */}
      <section className="py-16 bg-stone-900 relative overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1600&q=80" alt="Travelling bags" fill className="object-cover opacity-20" sizes="100vw" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-4">New Arrivals</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-5">Travelling Bags<br />Built for Every Journey</h2>
            <p className="text-stone-400 leading-relaxed mb-8">From weekend getaways to long-haul adventures — our travel bags combine durability, style and smart organisation so you can focus on the journey, not the luggage.</p>
            <Link href="/shop/catalog/travelling-bags" className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 font-bold rounded-xl hover:bg-amber-400 transition-colors" style={{ color: "#1c1917" }}>
              Shop Travelling Bags <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden hidden lg:block">
            <Image src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85" alt="Travelling bags collection" fill className="object-cover" sizes="50vw" />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newest.length > 0 && (
        <section className="py-16 sm:py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Just In</p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">New Arrivals</h2>
                </div>
                <Link href="/shop/catalog" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-stone-900">View all <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </AnimateIn>
            <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {newest.map((p) => <AnimateInChild key={p.slug}><ProductCard product={p} /></AnimateInChild>)}
            </AnimateIn>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Customer Reviews</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-3">What Our Customers Say</h2>
          </div>
          <div className="flex flex-col items-center gap-2 mb-12">
            <div className="flex gap-1">{Array.from({length:5}).map((_,i)=><Star key={i} className="w-7 h-7 text-amber-400 fill-amber-400"/>)}</div>
            <p className="text-3xl font-bold text-stone-900">4.9 <span className="text-base font-normal text-stone-500">out of 5</span></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {name:"Adaeze O.",location:"Lagos",product:"Moroccan Berber Rug",rating:5,review:"Absolutely stunning rug. The quality far exceeded my expectations — the colours are rich, the pile is thick, and it has completely transformed my living room.",avatar:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop&crop=face&q=80"},
              {name:"Emeka T.",location:"Abuja",product:"Memory Foam Neck Pillow",rating:5,review:"I've tried many travel pillows but this one is genuinely different. The memory foam conforms perfectly to your neck and I actually slept on my last flight.",avatar:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face&q=80"},
              {name:"Fatima B.",location:"Port Harcourt",product:"Ergonomic Lumbar Support",rating:5,review:"Working from home has been so much better since I got this. My lower back pain has reduced significantly within two weeks.",avatar:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&h=120&fit=crop&crop=face&q=80"},
              {name:"Chidi A.",location:"Enugu",product:"Velvet Luxury Throw Cushion",rating:5,review:"Bought four of these in different colours and they look incredible on the sofa. The velvet is soft and premium. Highly recommend.",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face&q=80"},
              {name:"Ngozi E.",location:"Ibadan",product:"Acupressure Massage Mat",rating:4,review:"After a week of daily use my back and shoulder tension has noticeably reduced. The carry bag is a nice touch. Would definitely buy again.",avatar:"https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=120&h=120&fit=crop&crop=face&q=80"},
              {name:"Tunde M.",location:"Lagos",product:"Chunky Knit Throw Blanket",rating:5,review:"Exactly as pictured — gorgeous chunky knit, generous size, and so warm. Casa Haven is now my go-to for home accessories.",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&q=80"},
            ].map(({name,location,product,rating,review,avatar})=>(
              <div key={name} className="bg-stone-50 rounded-2xl p-6 border border-stone-100 flex flex-col">
                <div className="flex gap-0.5 mb-4">{Array.from({length:5}).map((_,i)=><Star key={i} className={`w-4 h-4 ${i<rating?"text-amber-400 fill-amber-400":"text-stone-200 fill-stone-200"}`}/>)}</div>
                <blockquote className="text-stone-700 text-sm leading-relaxed mb-5 flex-1 italic">&ldquo;{review}&rdquo;</blockquote>
                <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-full px-3 py-1 w-fit mb-4">{product}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 bg-stone-200">
                    <Image src={avatar} alt={name} fill className="object-cover" sizes="36px" />
                  </div>
                  <div><p className="text-sm font-semibold text-stone-900">{name}</p><p className="text-xs text-stone-500">{location} · Verified Purchase</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

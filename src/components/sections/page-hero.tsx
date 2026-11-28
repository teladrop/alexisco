import { cn } from "@/src/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  size?: "default" | "sm";
}

export function PageHero({ eyebrow, title, description, className, size = "default" }: PageHeroProps) {
  return (
    <section className={cn(
      "relative bg-gradient-to-br from-[#082C63] via-[#0a3a7a] to-[#0878D1] overflow-hidden",
      size === "default" ? "py-20 sm:py-28" : "py-14 sm:py-20",
      className
    )}>
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#0878D1]/20 blur-3xl pointer-events-none" />

      <div className="container-brand relative z-10 text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#93B8D8]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#93B8D8]">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto">
          {title}
        </h1>
        {description && (
          <p className="mt-5 text-base sm:text-lg text-[#93B8D8] max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

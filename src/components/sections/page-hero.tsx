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
      "dark-section bg-gradient-to-br from-[#082C63] to-[#003B80]",
      size === "default" ? "py-20 sm:py-28" : "py-14 sm:py-20",
      className
    )}>
      <div className="container-brand text-center">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-widest uppercase text-[#93B8D8] mb-4">
            {eyebrow}
          </p>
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

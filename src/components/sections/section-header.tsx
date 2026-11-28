import { cn } from "@/src/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  light?: boolean;
}

export function SectionHeader({
  eyebrow, title, description, align = "center", className, titleClassName, light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", "mb-10 sm:mb-12", className)}>
      {eyebrow && (
        <div className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-3",
          light ? "text-[#93B8D8]" : "text-[#0878D1]"
        )}>
          <span className="w-5 h-px bg-current" />
          {eyebrow}
          <span className="w-5 h-px bg-current" />
        </div>
      )}
      <h2 className={cn(
        "font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight",
        light ? "text-white" : "text-[#082C63]",
        titleClassName
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mt-4 text-base sm:text-lg leading-relaxed",
          light ? "text-[#93B8D8]" : "text-[#64748B]",
          align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
        )}>
          {description}
        </p>
      )}
    </div>
  );
}

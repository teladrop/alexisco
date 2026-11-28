import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#EAF4FC] text-[#082C63]",
        navy: "bg-[#082C63] text-white",
        royal: "bg-[#0878D1] text-white",
        outline: "border border-[#D1E4F5] text-[#64748B]",
        success: "bg-green-50 text-green-700",
        warning: "bg-amber-50 text-amber-700",
        closed: "bg-gray-100 text-gray-500",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

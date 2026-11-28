import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-md border border-[#D1E4F5] bg-white px-4 py-3 text-sm text-[#14243D] placeholder:text-[#64748B] transition-colors resize-y",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:border-[#0878D1]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };

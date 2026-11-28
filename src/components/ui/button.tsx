"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer btn-base",
  {
    variants: {
      variant: {
        default:      "btn-default bg-[#082C63] hover:bg-[#0878D1] shadow-sm",
        primary:      "btn-primary bg-[#0878D1] hover:bg-[#082C63] shadow-sm",
        outline:      "btn-outline border-2 border-[#082C63] bg-transparent hover:bg-[#082C63]",
        outlineLight: "btn-outline-light border-2 border-white bg-transparent hover:bg-white",
        ghost:        "btn-ghost bg-transparent hover:bg-[#EAF4FC]",
        link:         "btn-link bg-transparent p-0 h-auto underline-offset-4 hover:underline",
        destructive:  "btn-destructive bg-red-600 hover:bg-red-700",
        secondary:    "btn-secondary bg-[#EAF4FC] hover:bg-[#D1E4F5]",
      },
      size: {
        sm:      "h-9 px-4 text-xs rounded-md",
        default: "h-11 px-6 py-2 rounded-md",
        lg:      "h-12 px-8 text-base rounded-lg",
        xl:      "h-14 px-10 text-base rounded-lg",
        icon:    "h-10 w-10 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  animate?: boolean;
}

const MotionButton = motion.create("button");

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, animate = true, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild) {
      return <Slot className={classes} ref={ref} {...props} />;
    }
    if (animate) {
      return (
        <MotionButton
          whileTap={{ scale: 0.97 }}
          className={classes}
          ref={ref}
          {...(props as React.ComponentProps<typeof MotionButton>)}
        />
      );
    }
    return <button className={classes} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-label text-label-lg transition-[color,background-color,border-color,transform] duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "cta-pill cta-pill-primary rounded-full border-[1.5px] border-primary bg-primary text-on-primary px-6 py-3 hover:text-on-lime hover:border-primary",
        lime:
          "cta-pill cta-pill-lime rounded-full border-[1.5px] border-on-lime/20 bg-lime text-on-lime px-6 py-3 hover:text-on-primary hover:border-lime",
        linkUnderline:
          "gap-1.5 text-on-surface border-b border-on-surface pb-0.5 transition-opacity hover:opacity-70 rounded-none px-0 py-0",
        ghostDark:
          "rounded-full text-on-forest hover:text-lime px-4 py-2",
      },
      size: {
        default: "",
        lg: "px-7 py-3.5",
        icon: "w-12 h-12 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

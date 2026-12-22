import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full font-label transition-[background-color,color,transform,border-color] duration-state-change ease-state-change select-none",
  {
    variants: {
      variant: {
        lime: "bg-lime text-on-lime border border-on-lime/15 px-4 py-1.5 text-label-md hover:bg-lime-bright hover:border-on-lime/35 hover:-translate-y-0.5",
        limeCompact:
          "bg-lime text-on-lime border border-on-lime/15 px-3.5 py-1.5 text-label-md hover:bg-lime-bright",
        surface:
          "bg-surface text-on-surface px-4 py-1.5 text-label-md border border-outline hover:border-primary/40",
        darkOutline:
          "bg-primary/60 text-lime border border-lime/30 px-3.5 py-1 text-label-sm",
      },
    },
    defaultVariants: {
      variant: "lime",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

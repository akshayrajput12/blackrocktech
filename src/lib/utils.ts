import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display-xl",
        "text-display-xl-mobile",
        "text-display-lg",
        "text-display-lg-mobile",
        "text-headline-lg",
        "text-headline-lg-mobile",
        "text-headline-md",
        "text-title-lg",
        "text-title-md",
        "text-body-lg",
        "text-body-md",
        "text-label-lg",
        "text-label-md",
        "text-label-sm",
      ],
      "text-color": [
        "text-surface",
        "text-on-surface",
        "text-surface-alt",
        "text-on-surface-alt",
        "text-primary",
        "text-on-primary",
        "text-forest",
        "text-on-forest",
        "text-lime",
        "text-on-lime",
        "text-lime-bright",
        "text-on-lime-bright",
        "text-muted",
        "text-secondary-text",
      ],
    },
  },
});

/**
 * Merges Tailwind CSS class names safely while keeping custom typography
 * (`text-label-*`) and palette color (`text-on-*`) classes distinct.
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}

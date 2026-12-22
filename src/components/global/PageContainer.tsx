import * as React from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Shared layout container enforcing consistent responsive horizontal padding
 * and max-width alignment from header to mega-footer.
 */
export function PageContainer({
  children,
  className,
  ...props
}: PageContainerProps) {
  return (
    <div className={cn("site-container", className)} {...props}>
      {children}
    </div>
  );
}

// components/gradient-text.tsx
import { cn } from "@/lib/utils";
import React from "react";

interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  from?: string;
  to?: string;
  via?: string;
  darkFrom?: string;
  darkTo?: string;
  darkVia?: string;
}

export const GradientText = ({ 
  children, 
  className,
  from = "from-green-600",
  to = "to-green-500",
  via,
  darkFrom = "dark:from-green-400",
  darkTo = "dark:to-green-300",
  darkVia,
  ...props 
}: GradientTextProps) => {
  return (
    <span
      className={cn(
        "bg-linear-to-r",
        from,
        to,
        via,
        darkFrom,
        darkTo,
        darkVia,
        "bg-clip-text text-transparent",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
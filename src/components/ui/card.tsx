import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary";
}

function Card({ className, variant = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-sm shadow-black/20",
        variant === "secondary" && "bg-slate-950/80",
        className,
      )}
      {...props}
    />
  );
}

export { Card };

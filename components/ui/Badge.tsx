import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 min-h-7 text-[10px] font-bold uppercase tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-[var(--muted)] text-[var(--foreground)] border-[var(--border)]",
        secondary: "bg-blue-50 text-[var(--secondary)] border-blue-100",
        outline: "bg-transparent text-[var(--muted-foreground)] border-[var(--border)]",
        success: "bg-emerald-50 text-emerald-700 border-emerald-200",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

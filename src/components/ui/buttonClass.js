import { cn } from "../../lib/utils";

const variants = {
  primary: "bg-leaf-700 text-white hover:bg-leaf-900",
  outline: "border border-leaf-700 text-leaf-700 hover:bg-leaf-100",
  danger: "bg-red-800 text-white hover:bg-red-900",
};

export const buttonClass = (variant = "primary", className = "") =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-lg font-semibold leading-tight transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    className
  );

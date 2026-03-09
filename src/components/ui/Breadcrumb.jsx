import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumb({ items, className, variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <nav className={cn("flex items-center text-sm py-4 overflow-x-auto select-none", className)}>
      <Link
        href="/"
        className={cn(
          "flex items-center gap-1.5 transition-colors duration-200",
          isDark
            ? "text-brand-100/70 hover:text-white"
            : "text-gray-500 hover:text-brand-600"
        )}
      >
        <Home size={16} />
        <span className="sr-only">Trang chủ</span>
      </Link>

      {items.map((item, i) => (
        <span key={i} className="flex items-center flex-shrink-0">
          <ChevronRight
            size={14}
            className={cn(
              "mx-2 flex-shrink-0",
              isDark ? "text-brand-400/40" : "text-gray-300"
            )}
          />
          {item.href ? (
            <Link
              href={item.href}
              className={cn(
                "transition-colors duration-200",
                isDark
                  ? "text-brand-100/70 hover:text-white underline-offset-4 hover:underline"
                  : "text-gray-500 hover:text-brand-600"
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className={cn(
                "font-semibold tracking-tight",
                isDark ? "text-brand-50" : "text-gray-900"
              )}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
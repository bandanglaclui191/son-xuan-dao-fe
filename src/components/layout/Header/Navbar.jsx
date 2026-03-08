"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Sparkles } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <nav>
      <ul className="flex items-center gap-0.5">
        {mainNav.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => setHoveredItem(item.href)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm",
                  "font-medium transition-all duration-200",
                  isActive
                    ? "text-secondary bg-secondary-50"
                    : "text-brand-700 hover:text-secondary hover:bg-secondary-50"
                )}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    size={14}
                    className={cn(
                      "transition-transform duration-200",
                      hoveredItem === item.href ? "rotate-180" : ""
                    )}
                  />
                )}

                {/* Active indicator */}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5
                               bg-brand-600 rounded-full"
                  />
                )}
              </Link>

              {/* Dropdown */}
              {item.children && (
                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50",
                    "transition-all duration-200",
                    hoveredItem === item.href
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  )}
                >
                  {/* Arrow */}
                  <div
                    className="absolute top-2 left-1/2 -translate-x-1/2 -translate-y-1/2
                               w-3 h-3 bg-white border-l border-t border-gray-100
                               rotate-45 z-10"
                  />

                  <ul
                    className="relative w-60 bg-white rounded-2xl shadow-xl
                               border border-gray-100 py-2 overflow-hidden"
                  >
                    {item.children.map((child, idx) => (
                      <li key={child.href}>
                        {/* Divider trước mục highlight */}
                        {child.highlight && idx > 0 && (
                          <div className="my-1 mx-3 border-t border-gray-100" />
                        )}

                        <Link
                          href={child.href}
                          className={cn(
                            "flex items-center gap-2 mx-2 px-3 py-2.5 rounded-xl",
                            "text-sm transition-all duration-150",
                            child.highlight
                              ? "text-brand-600 font-semibold bg-gradient-to-r from-brand-50 to-transparent hover:from-brand-100"
                              : "text-gray-600 hover:text-brand-600 hover:bg-gray-50"
                          )}
                        >
                          {child.highlight && (
                            <Sparkles size={14} className="text-accent flex-shrink-0" />
                          )}
                          <span>{child.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
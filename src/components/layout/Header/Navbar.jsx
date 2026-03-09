"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Sparkles,
  ArrowRight,
  Home,
  Building,
  Droplets,
  Paintbrush,
  TreePine,
  BrickWall,
  Package,
  Palette,
  Target
} from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

// Icon mapping cho dropdown (tuỳ chỉnh theo menu)
const menuIcons = {
  "/products/category/interior": <Home size={18} />,
  "/products/category/exterior": <Building size={18} />,
  "/products/category/waterproof": <Droplets size={18} />,
  "/products/category/primer": <Paintbrush size={18} />,
  "/products/category/wood-metal": <TreePine size={18} />,
  "/products/category/putty": <BrickWall size={18} />,
  "/products": <Package size={18} />,
  "/colors": <Palette size={18} />,
  "/colors/mixer": <Target size={18} />,
};

export function Navbar() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const navRef = useRef(null);
  const itemRefs = useRef({});

  // Animated underline indicator theo active item
  useEffect(() => {
    const activeItem = mainNav.find(
      (item) =>
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(item.href))
    );

    if (activeItem && itemRefs.current[activeItem.href]) {
      const el = itemRefs.current[activeItem.href];
      const nav = navRef.current;
      if (el && nav) {
        const navRect = nav.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        setIndicatorStyle({
          left: elRect.left - navRect.left,
          width: elRect.width,
          opacity: 1,
        });
      }
    } else {
      setIndicatorStyle({ opacity: 0 });
    }
  }, [pathname]);

  // Hover indicator
  const handleHoverIndicator = (href) => {
    if (itemRefs.current[href] && navRef.current) {
      const el = itemRefs.current[href];
      const nav = navRef.current;
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      setIndicatorStyle({
        left: elRect.left - navRect.left,
        width: elRect.width,
        opacity: 1,
      });
    }
  };

  const handleMouseLeaveNav = () => {
    // Reset về active item
    const activeItem = mainNav.find(
      (item) =>
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(item.href))
    );

    if (activeItem && itemRefs.current[activeItem.href]) {
      const el = itemRefs.current[activeItem.href];
      const nav = navRef.current;
      if (el && nav) {
        const navRect = nav.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        setIndicatorStyle({
          left: elRect.left - navRect.left,
          width: elRect.width,
          opacity: 1,
        });
      }
    } else {
      setIndicatorStyle({ opacity: 0 });
    }

    setHoveredItem(null);
  };

  return (
    <nav
      ref={navRef}
      className="relative"
      onMouseLeave={handleMouseLeaveNav}
    >
      <ul className="flex items-center gap-0.5">
        {mainNav.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const isHovered = hoveredItem === item.href;

          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => {
                setHoveredItem(item.href);
                handleHoverIndicator(item.href);
              }}
            >
              <Link
                ref={(el) => { itemRefs.current[item.href] = el; }}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1 px-4 py-2.5 rounded-xl text-[13px]",
                  "font-medium transition-all duration-200 select-none",
                  isActive
                    ? "text-brand-700"
                    : "text-gray-600 hover:text-brand-700"
                )}
              >
                {item.label}

                {item.children && (
                  <ChevronDown
                    size={13}
                    strokeWidth={2.5}
                    className={cn(
                      "transition-transform duration-300 ease-out",
                      isHovered ? "rotate-180" : ""
                    )}
                  />
                )}
              </Link>

              {/* ===== MEGA DROPDOWN ===== */}
              {item.children && (
                <div
                  className={cn(
                    "absolute top-full pt-3 z-50",
                    // Dropdown lớn (Sản phẩm) căn giữa, dropdown nhỏ căn trái
                    item.children.length > 4
                      ? "left-1/2 -translate-x-1/2"
                      : "left-0",
                    "transition-all duration-250 ease-out",
                    isHovered
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-3 pointer-events-none"
                  )}
                >
                  {/* Arrow */}
                  <div
                    className={cn(
                      "absolute top-3 -translate-y-1/2 w-3.5 h-3.5",
                      "bg-white border-l border-t border-gray-200/80",
                      "rotate-45 z-20 shadow-sm",
                      item.children.length > 4
                        ? "left-1/2 -translate-x-1/2"
                        : "left-8"
                    )}
                  />

                  {/* Dropdown Card */}
                  <div
                    className={cn(
                      "relative bg-white rounded-2xl shadow-2xl shadow-gray-200/60",
                      "border border-gray-200/80 overflow-hidden",
                      item.children.length > 4 ? "w-[480px]" : "w-64"
                    )}
                  >
                    {/* Header */}
                    <div className="px-5 pt-4 pb-3 border-b border-gray-100 bg-gray-50/50">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {item.label}
                      </p>
                    </div>

                    {/* Items */}
                    <div
                      className={cn(
                        "p-2",
                        item.children.length > 4
                          ? "grid grid-cols-2 gap-0.5"
                          : "space-y-0.5"
                      )}
                    >
                      {item.children.map((child, idx) => {
                        const icon = menuIcons[child.href];
                        const isChildActive = pathname === child.href;

                        return (
                          <div key={child.href}>
                            {/* Divider trước mục highlight */}
                            {child.highlight && idx > 0 && !item.children[idx - 1]?.highlight && (
                              <div
                                className={cn(
                                  "border-t border-gray-100",
                                  item.children.length > 4
                                    ? "col-span-2 my-1 mx-2"
                                    : "my-1 mx-2"
                                )}
                              />
                            )}

                            <Link
                              href={child.href}
                              className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl",
                                "text-sm transition-all duration-150 group/item",
                                child.highlight
                                  ? "bg-gradient-to-r from-brand-50 to-accent-light/5 hover:from-brand-100 hover:to-accent-light/10 text-brand-700 font-semibold"
                                  : isChildActive
                                    ? "bg-brand-50 text-brand-700 font-medium"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                              )}
                            >
                              {/* Icon */}
                              {child.highlight ? (
                                <span
                                  className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-brand-100
                                             flex items-center justify-center flex-shrink-0
                                             group-hover/item:scale-110 transition-transform"
                                >
                                  <Sparkles size={14} className="text-accent-dark" />
                                </span>
                              ) : icon ? (
                                <span
                                  className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center text-base",
                                    "flex-shrink-0 group-hover/item:scale-110 transition-transform",
                                    isChildActive ? "bg-brand-100" : "bg-gray-100"
                                  )}
                                >
                                  {icon}
                                </span>
                              ) : (
                                <span
                                  className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center",
                                    "flex-shrink-0 group-hover/item:scale-110 transition-transform",
                                    isChildActive
                                      ? "bg-brand-100"
                                      : "bg-gray-100 group-hover/item:bg-gray-200"
                                  )}
                                >
                                  <span
                                    className={cn(
                                      "w-1.5 h-1.5 rounded-full",
                                      isChildActive ? "bg-brand-500" : "bg-gray-400"
                                    )}
                                  />
                                </span>
                              )}

                              {/* Label */}
                              <span className="flex-1">{child.label}</span>

                              {/* Arrow on hover */}
                              <ArrowRight
                                size={14}
                                className="text-gray-300 opacity-0 -translate-x-1
                                           group-hover/item:opacity-100 group-hover/item:translate-x-0
                                           transition-all duration-200 flex-shrink-0"
                              />
                            </Link>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer CTA (chỉ hiện cho dropdown lớn) */}
                    {item.children.length > 4 && (
                      <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50">
                        <Link
                          href={item.href}
                          className="flex items-center justify-center gap-2 w-full py-2.5
                                     bg-brand-600 hover:bg-brand-700 text-white
                                     rounded-xl text-sm font-semibold transition
                                     active:scale-[0.98]"
                        >
                          Xem tất cả {item.label.toLowerCase()}
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* ===== SLIDING INDICATOR ===== */}
      <div
        className="absolute bottom-0 h-[2.5px] bg-gradient-to-r from-brand-500 to-brand-600
                   rounded-full transition-all duration-300 ease-out"
        style={{
          left: indicatorStyle.left || 0,
          width: indicatorStyle.width || 0,
          opacity: indicatorStyle.opacity || 0,
        }}
      />
    </nav>
  );
}
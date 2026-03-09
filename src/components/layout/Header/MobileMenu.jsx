"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Sparkles,
  ArrowRight,
  X,
  Clock,
  Facebook,
  Youtube,
  Instagram,
  Home,
  ShoppingBag,
  Palette,
  Building2,
  BookOpen,
  Newspaper,
  Building,
  Droplets,
  Paintbrush,
  TreePine,
  BrickWall,
  Package,
  Target
} from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

// Icon mapping cho menu items
const menuIcons = {
  "/": <Home size={18} />,
  "/products": <ShoppingBag size={18} />,
  "/colors": <Palette size={18} />,
  "/projects": <Building2 size={18} />,
  "/guides": <BookOpen size={18} />,
  "/blog": <Newspaper size={18} />,
  "/dealers": <MapPin size={18} />,
  "/contact": <Phone size={18} />,
};

const subMenuIcons = {
  "/products/category/interior": <Home size={16} />,
  "/products/category/exterior": <Building size={16} />,
  "/products/category/waterproof": <Droplets size={16} />,
  "/products/category/primer": <Paintbrush size={16} />,
  "/products/category/wood-metal": <TreePine size={16} />,
  "/products/category/putty": <BrickWall size={16} />,
  "/products": <Package size={16} />,
  "/colors": <Palette size={16} />,
  "/colors/mixer": <Target size={16} />,
};

const socialIcons = {
  facebook: Facebook,
  youtube: Youtube,
  instagram: Instagram,
};

export function MobileMenu({ isOpen, onClose }) {
  const pathname = usePathname();
  const [openSub, setOpenSub] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Khoá scroll body
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setIsAnimating(true);
    } else {
      document.body.style.overflow = "";
      // Delay reset submenu khi đóng
      const timer = setTimeout(() => {
        setOpenSub(null);
        setIsAnimating(false);
      }, 300);
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleSub = (href) => {
    setOpenSub(openSub === href ? null : href);
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <>
      {/* ===== BACKDROP ===== */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        )}
        onClick={onClose}
      >
        {/* Gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/40 to-black/20 backdrop-blur-sm" />
      </div>

      {/* ===== SLIDE PANEL ===== */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-[88%] max-w-[380px] z-50",
          "lg:hidden flex flex-col",
          "bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* ===== HEADER ===== */}
        <div className="relative flex items-center justify-between px-5 h-16 border-b border-gray-100">
          {/* Logo */}
          <Link href="/" onClick={handleLinkClick} className="relative z-10">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={120}
              height={40}
              className="h-8 w-auto"
            />
          </Link>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="relative z-10 w-10 h-10 flex items-center justify-center
                       rounded-xl bg-gray-100 text-gray-500
                       hover:bg-red-50 hover:text-red-500
                       active:scale-90 transition-all duration-200"
            aria-label="Đóng menu"
          >
            <X size={18} strokeWidth={2.5} />
          </button>

          {/* Header gradient accent */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-500 via-accent to-brand-500 opacity-30" />
        </div>

        {/* ===== NAV ITEMS (Scrollable) ===== */}
        <nav className="flex-1 overflow-y-auto overscroll-contain">
          <div className="py-3 px-3">
            {/* Menu Label */}
            <p className="px-3 mb-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em]">
              Menu
            </p>

            <ul className="space-y-0.5">
              {mainNav.map((item, index) => {
                const isSubOpen = openSub === item.href;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                const icon = menuIcons[item.href];

                return (
                  <li
                    key={item.href}
                    style={{
                      animationDelay: isAnimating ? `${index * 40}ms` : "0ms",
                    }}
                    className={cn(
                      isAnimating && isOpen ? "animate-slideInRight" : ""
                    )}
                  >
                    <div className="flex items-center gap-1">
                      {/* Main Link */}
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className={cn(
                          "flex-1 flex items-center gap-3 py-3 px-3 rounded-xl transition-all",
                          isActive
                            ? "bg-brand-50 text-brand-700"
                            : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                        )}
                      >
                        {/* Icon */}
                        {icon && (
                          <span
                            className={cn(
                              "w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0",
                              isActive ? "bg-brand-100" : "bg-gray-100"
                            )}
                          >
                            {icon}
                          </span>
                        )}

                        <span className={cn(
                          "font-medium text-[15px]",
                          isActive ? "font-semibold" : ""
                        )}>
                          {item.label}
                        </span>

                        {/* Active dot */}
                        {isActive && (
                          <span className="ml-auto w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />
                        )}
                      </Link>

                      {/* Expand Button */}
                      {item.children && (
                        <button
                          onClick={() => toggleSub(item.href)}
                          className={cn(
                            "w-11 h-11 flex items-center justify-center rounded-xl",
                            "transition-all duration-200 active:scale-90 flex-shrink-0",
                            isSubOpen
                              ? "bg-brand-100 text-brand-600 shadow-sm"
                              : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                          )}
                          aria-label={`Mở danh mục ${item.label}`}
                        >
                          <ChevronDown
                            size={18}
                            strokeWidth={2.5}
                            className={cn(
                              "transition-transform duration-300 ease-out",
                              isSubOpen ? "rotate-180" : ""
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {/* ===== SUB ITEMS ===== */}
                    {item.children && (
                      <div
                        className={cn(
                          "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isSubOpen
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="relative ml-6 pl-4 py-1.5 mb-1">
                          {/* Vertical line */}
                          <div className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-brand-200 via-brand-300 to-brand-200" />

                          <ul className="space-y-0.5">
                            {item.children.map((child, childIdx) => {
                              const childIcon = subMenuIcons[child.href];
                              const isChildActive = pathname === child.href;

                              return (
                                <li key={child.href}>
                                  {/* Divider trước highlight */}
                                  {child.highlight && childIdx > 0 && (
                                    <div className="my-2 mx-1 border-t border-dashed border-gray-200" />
                                  )}

                                  <Link
                                    href={child.href}
                                    onClick={handleLinkClick}
                                    className={cn(
                                      "flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm",
                                      "transition-all duration-150 group/sub",
                                      child.highlight
                                        ? "bg-gradient-to-r from-brand-50 to-accent/5 text-brand-700 font-semibold hover:from-brand-100"
                                        : isChildActive
                                          ? "bg-brand-50 text-brand-700 font-medium"
                                          : "text-gray-500 hover:text-gray-800 hover:bg-gray-50 active:bg-gray-100"
                                    )}
                                  >
                                    {/* Sub Icon */}
                                    {child.highlight ? (
                                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent/20 to-brand-100 flex items-center justify-center flex-shrink-0">
                                        <Sparkles size={13} className="text-accent-dark" />
                                      </span>
                                    ) : childIcon ? (
                                      <span
                                        className={cn(
                                          "w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0",
                                          isChildActive ? "bg-brand-100" : "bg-gray-100"
                                        )}
                                      >
                                        {childIcon}
                                      </span>
                                    ) : (
                                      <span
                                        className={cn(
                                          "w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0",
                                          isChildActive ? "bg-brand-100" : "bg-gray-100"
                                        )}
                                      >
                                        <span className={cn(
                                          "w-1.5 h-1.5 rounded-full",
                                          isChildActive ? "bg-brand-500" : "bg-gray-400"
                                        )} />
                                      </span>
                                    )}

                                    <span className="flex-1">{child.label}</span>

                                    <ArrowRight
                                      size={13}
                                      className="text-gray-300 opacity-0 -translate-x-1
                                                 group-hover/sub:opacity-100 group-hover/sub:translate-x-0
                                                 transition-all duration-200 flex-shrink-0"
                                    />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* ===== BOTTOM SECTION ===== */}
        <div className="border-t border-gray-100 bg-gradient-to-b from-gray-50/80 to-gray-100/50">
          {/* CTA Buttons */}
          <div className="p-4 space-y-2.5">
            {/* Hotline */}
            <a
              href={`tel:${siteConfig.contact.hotline}`}
              className="flex items-center justify-center gap-2.5
                         bg-gradient-to-r from-red-600 to-red-500
                         hover:from-red-700 hover:to-red-600
                         text-white py-3.5 rounded-2xl font-semibold
                         shadow-lg shadow-red-500/20
                         active:scale-[0.97] transition-all duration-200"
            >
              {/* Pulse ring */}
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/25" />
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <Phone size={16} />
                </span>
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[10px] font-normal text-red-100">
                  Gọi tư vấn miễn phí
                </span>
                <span className="text-[15px] tracking-wide">
                  {siteConfig.contact.hotline}
                </span>
              </span>
            </a>

            {/* Zalo */}
            <a
              href={`https://zalo.me/${siteConfig.contact.zalo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5
                         bg-[#0068FF] hover:bg-[#0054CC]
                         text-white py-3 rounded-2xl font-semibold
                         shadow-lg shadow-blue-500/15
                         active:scale-[0.97] transition-all duration-200"
            >
              <span className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                Z
              </span>
              Chat Zalo — Phản hồi nhanh
              <ExternalLink size={13} className="opacity-60" />
            </a>
          </div>

          {/* Contact Info */}
          <div className="px-4 pb-3 space-y-2">
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl
                           text-gray-500 hover:text-brand-600 hover:bg-white
                           transition-all"
              >
                <span className="w-7 h-7 bg-gray-200/60 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={13} className="text-gray-400" />
                </span>
                {siteConfig.contact.email}
              </a>

              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-500">
                <span className="w-7 h-7 bg-gray-200/60 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock size={13} className="text-gray-400" />
                </span>
                {siteConfig.contact.workingHours}
              </div>

              <div className="flex items-start gap-2.5 px-3 py-2 rounded-xl text-gray-500">
                <span className="w-7 h-7 bg-gray-200/60 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={13} className="text-gray-400" />
                </span>
                <span className="leading-relaxed">{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Social + Copyright */}
          <div className="px-4 pb-4 pt-2 border-t border-gray-200/60">
            <div className="flex items-center justify-between">
              {/* Social Icons */}
              <div className="flex items-center gap-1.5">
                {Object.entries(siteConfig.social).map(([key, url]) => {
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-xl
                                 bg-gray-200/60 text-gray-500
                                 hover:bg-brand-500 hover:text-white
                                 active:scale-90 transition-all duration-200"
                      aria-label={key}
                    >
                      {Icon ? (
                        <Icon size={15} />
                      ) : (
                        <span className="text-[11px] font-bold uppercase">
                          {key.charAt(0)}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Copyright */}
              <p className="text-[10px] text-gray-400">
                © {new Date().getFullYear()} {siteConfig.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
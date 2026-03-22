"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Search, Phone } from "lucide-react";
import { Navbar } from "./Navbar";
import { MobileMenu } from "./MobileMenu";
import { SearchBar } from "./SearchBar";
import { TopBar } from "./TopBar";
import { siteConfig } from "@/data/siteConfig";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [topBarClosed, setTopBarClosed] = useState(false);
  const { scrollY } = useScrollPosition();
  const isScrolled = scrollY > 50;

  // ❌ XÓA useEffect scroll lock ở đây — MobileMenu đã tự quản lý

  return (
    <>
      {/* 
        Layout Placeholder:
        - Prevents jittering by maintaining a stable document flow height.
        - mobile: 80px (h-20)
        - desktop: 128px (h-32) if TopBar is active, 80px if TopBar is closed.
      */}
      <div 
        className={cn(
          "w-full transition-all duration-300",
          topBarClosed ? "h-20" : "h-20 lg:h-32"
        )} 
      />

      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100"
            : "bg-white shadow-sm border-b border-gray-100"
        )}
      >
        {/* Top Bar - ẩn khi scroll hoặc user đóng */}
        <div
          className={cn(
            "transition-all duration-300 overflow-hidden",
            (isScrolled || topBarClosed) ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          )}
        >
          <TopBar onClose={() => setTopBarClosed(true)} />
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              isScrolled ? "h-16" : "h-20"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 relative group">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.name}
                width={160}
                height={60}
                className={cn(
                  "w-auto transition-all duration-300",
                  isScrolled ? "h-10" : "h-14"
                )}
                priority
              />
              <span
                className="absolute inset-0 rounded-lg bg-brand-500/0
                           group-hover:bg-brand-500/5 transition-colors duration-300"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex flex-1 justify-center mx-6">
              <Navbar />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              {/* Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="relative p-2.5 rounded-xl text-brand-700
                           hover:text-secondary hover:bg-secondary/10
                           transition-all duration-200 group"
                aria-label="Tìm kiếm"
              >
                <Search size={20} strokeWidth={2.5} />
                <span
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1
                             bg-gray-800 text-white text-xs rounded-md whitespace-nowrap
                             opacity-0 group-hover:opacity-100 transition pointer-events-none"
                >
                  Tìm kiếm
                </span>
              </button>

              {/* Divider */}
              <div className="hidden md:block w-px h-6 bg-gray-200 mx-1" />

              {/* Hotline - Desktop */}
              <a
                href={`tel:${siteConfig.contact.hotline}`}
                className="hidden md:flex items-center gap-2.5 bg-gradient-to-r
                           from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary-dark
                           text-white pl-3.5 pr-5 py-2.5 rounded-full text-sm
                           font-semibold transition-all duration-300 shadow-md
                           shadow-secondary/25 hover:shadow-lg hover:shadow-secondary/30
                           hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping
                               rounded-full bg-white/30"
                  />
                  <span
                    className="relative flex h-8 w-8 items-center justify-center
                               rounded-full bg-white/20"
                  >
                    <Phone size={15} />
                  </span>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] font-normal opacity-80">
                    Hotline
                  </span>
                  <span className="tracking-wide">
                    {siteConfig.contact.hotline}
                  </span>
                </span>
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn(
                  "lg:hidden p-2 rounded-xl transition-all duration-200",
                  mobileOpen
                    ? "bg-secondary/10 text-secondary"
                    : "text-brand-700 hover:bg-gray-100"
                )}
                aria-label="Menu"
              >
                <div className="relative w-6 h-6">
                  <Menu
                    size={24}
                    className={cn(
                      "absolute inset-0 transition-all duration-300",
                      mobileOpen
                        ? "rotate-90 opacity-0 scale-50"
                        : "rotate-0 opacity-100 scale-100"
                    )}
                  />
                  <X
                    size={24}
                    className={cn(
                      "absolute inset-0 transition-all duration-300",
                      mobileOpen
                        ? "rotate-0 opacity-100 scale-100"
                        : "-rotate-90 opacity-0 scale-50"
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Đường kẻ gradient dưới header */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      </header>

      {/* Search Overlay */}
      {searchOpen && <SearchBar onClose={() => setSearchOpen(false)} />}

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
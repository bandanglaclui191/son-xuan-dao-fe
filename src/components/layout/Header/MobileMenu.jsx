"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Youtube,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

export function MobileMenu({ isOpen, onClose }) {
  const [openSub, setOpenSub] = useState(null);

  const toggleSub = (href) => {
    setOpenSub(openSub === href ? null : href);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={onClose}
      />

      {/* Slide Panel */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50",
          "lg:hidden flex flex-col shadow-2xl",
          "transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <Link href="/" onClick={onClose}>
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={120}
              height={40}
              className="h-9 w-auto"
            />
          </Link>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl
                       bg-gray-100 text-gray-500 hover:bg-red-50
                       hover:text-red-500 transition"
          >
            ✕
          </button>
        </div>

        {/* Nav Items - scrollable */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <ul className="space-y-0.5">
            {mainNav.map((item) => {
              const isSubOpen = openSub === item.href;

              return (
                <li key={item.href}>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex-1 py-3 px-3 text-gray-800 font-medium
                                 rounded-xl hover:bg-gray-50 transition"
                    >
                      {item.label}
                    </Link>

                    {item.children && (
                      <button
                        onClick={() => toggleSub(item.href)}
                        className={cn(
                          "w-10 h-10 flex items-center justify-center rounded-xl transition",
                          isSubOpen
                            ? "bg-brand-50 text-brand-600"
                            : "text-gray-400 hover:bg-gray-100"
                        )}
                      >
                        <ChevronDown
                          size={18}
                          className={cn(
                            "transition-transform duration-200",
                            isSubOpen ? "rotate-180" : ""
                          )}
                        />
                      </button>
                    )}
                  </div>

                  {/* Sub Items */}
                  {item.children && (
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300 ease-out",
                        isSubOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      )}
                    >
                      <ul className="ml-3 pl-3 border-l-2 border-brand-100 space-y-0.5 pb-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className={cn(
                                "flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm transition",
                                child.highlight
                                  ? "text-brand-600 font-semibold bg-brand-50"
                                  : "text-gray-500 hover:text-secondary hover:bg-gray-50"
                              )}
                            >
                              {child.highlight && <Sparkles size={14} className="text-accent" />}
                              {child.label}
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

        {/* Bottom Section */}
        <div className="border-t border-gray-100 p-4 space-y-3 bg-gray-50/50">
          {/* Hotline CTA */}
          <a
            href={`tel:${siteConfig.contact.hotline}`}
            className="flex items-center justify-center gap-2 mt-4 text-center bg-secondary hover:bg-secondary-dark
                       text-white py-3 rounded-xl font-semibold transition-colors"
          >
            <Phone size={18} /> Gọi ngay: {siteConfig.contact.hotline}
          </a>

          {/* Zalo */}
          <a
            href={`https://zalo.me/${siteConfig.contact.zalo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-500
                       text-white py-3 rounded-2xl font-semibold
                       active:scale-[0.98] transition-transform"
          >
            Chat Zalo
            <ExternalLink size={14} />
          </a>

          {/* Contact Info */}
          <div className="grid grid-cols-1 gap-2 text-xs text-gray-500 pt-2">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-2 hover:text-brand-600"
            >
              <Mail size={13} /> {siteConfig.contact.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={13} /> {siteConfig.contact.address}
            </span>
          </div>

          {/* Social */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {Object.entries(siteConfig.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full
                           bg-gray-200 text-gray-600 hover:bg-brand-500
                           hover:text-white transition-all text-xs font-bold uppercase"
                aria-label={key}
              >
                {key.charAt(0)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
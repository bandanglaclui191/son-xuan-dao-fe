"use client";

import { useState } from "react";
import {
  Mail,
  Clock,
  MapPin,
  Facebook,
  Youtube,
  Instagram,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

const socialIcons = {
  facebook: { icon: Facebook, color: "hover:bg-blue-600", label: "Facebook" },
};

export function TopBar() {
  const { contact, social } = siteConfig;
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block relative bg-gradient-to-r from-brand-800 via-brand-700 to-brand-800 text-white text-[13px] border-b border-white/10">
      {/* Animated gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-40" />

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-9">
          {/* ===== LEFT: Contact Info ===== */}
          <div className="flex items-center gap-3">
            {/* Email */}
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-1.5 text-white/80 hover:text-white
                         transition-all duration-200 relative"
              title={`Email: ${contact.email}`}
            >
              <span
                className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center
                           group-hover:bg-accent group-hover:scale-110 transition-all duration-200"
              >
                <Mail size={12} />
              </span>
              <span className="hidden xl:inline">{contact.email}</span>

              {/* Tooltip on hover */}
              <span
                className="absolute -bottom-8 left-0 px-2 py-1 bg-gray-900 text-white
                           text-xs rounded-md opacity-0 group-hover:opacity-100
                           transition-opacity pointer-events-none whitespace-nowrap z-10
                           xl:hidden"
              >
                {contact.email}
              </span>
            </a>

            {/* Divider */}
            <div className="w-px h-4 bg-white/20" />

            {/* Hotline */}
            <a
              href={`tel:${contact.hotline}`}
              className="group flex items-center gap-1.5 text-white/80 hover:text-white
                         transition-all duration-200"
              title={`Hotline: ${contact.hotline}`}
            >
              <span
                className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center
                           group-hover:bg-red-500 group-hover:scale-110 transition-all duration-200"
              >
                <Phone size={12} />
              </span>
              <span className="font-semibold">{contact.hotline}</span>
            </a>

            {/* Divider */}
            <div className="w-px h-4 bg-white/20" />

            {/* Working Hours */}
            <div
              className="flex items-center gap-1.5 text-white/70"
              title="Giờ làm việc"
            >
              <span className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
                <Clock size={12} />
              </span>
              <span className="hidden xl:inline">{contact.workingHours}</span>
            </div>

            {/* Divider */}
            <div className="w-px h-4 bg-white/20 hidden xl:block" />

            {/* Address - ĐÃ SỬA */}
            <div
              className="hidden xl:flex items-center gap-1.5 text-white/70 group relative"
              title={contact.address}
            >
              <span className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={12} />
              </span>
              <span className="whitespace-nowrap text-ellipsis overflow-hidden max-w-[400px] 2xl:max-w-none 2xl:overflow-visible">
                {contact.address}
              </span>

              {/* Tooltip hiện full địa chỉ khi hover */}
              <div
                className="absolute top-full left-0 mt-2 z-50
                           hidden group-hover:block
                           bg-gray-900 text-white text-xs
                           px-3 py-2 rounded-md shadow-lg
                           whitespace-nowrap border border-white/10
                           2xl:hidden"
              >
                <div className="absolute -top-1 left-4 w-2 h-2 bg-gray-900 rotate-45 border-l border-t border-white/10" />
                {contact.address}
              </div>
            </div>
          </div>

          {/* ===== RIGHT: Social + Close ===== */}
          <div className="flex items-center gap-2">
            {/* Social Icons */}
            <div className="flex items-center gap-0.5">
              {Object.entries(social).map(([key, url]) => {
                const socialData = socialIcons[key];
                if (!socialData) return null;

                const Icon = socialData.icon;

                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "w-7 h-7 rounded-md flex items-center justify-center",
                      "text-white/70 hover:text-white transition-all duration-200",
                      "hover:bg-white/15",
                      "relative group"
                    )}
                    aria-label={socialData.label}
                  >
                    <Icon size={13} />

                    {/* Tooltip */}
                    <span
                      className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1
                                 bg-gray-900 text-white text-xs rounded-md
                                 opacity-0 group-hover:opacity-100 transition-opacity
                                 pointer-events-none whitespace-nowrap z-10"
                    >
                      {socialData.label}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Divider */}
            <div className="w-px h-4 bg-white/20" />

            {/* Close Button */}
            <button
              onClick={() => setIsVisible(false)}
              className="w-7 h-7 rounded-md flex items-center justify-center
                         text-white/50 hover:text-white hover:bg-red-500/20
                         transition-all duration-200"
              aria-label="Đóng thanh thông tin"
              title="Đóng"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Shimmer effect */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent
                   -skew-x-12 animate-shimmer pointer-events-none"
        style={{
          animation: "shimmer 8s infinite",
        }}
      />
    </div>
  );
}
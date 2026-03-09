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
  facebook: { icon: Facebook, label: "Facebook" },
  youtube: { icon: Youtube, label: "Youtube" },
  instagram: { icon: Instagram, label: "Instagram" },
};

export function TopBar() {
  const { contact, social } = siteConfig;
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block bg-brand-700 text-white text-sm border-b border-brand-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-10">

          {/* Contact Info */}
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 hover:text-accent transition-colors"
              title={contact.email}
            >
              <Mail size={16} />
              <span className="hidden xl:inline">{contact.email}</span>
            </a>

            <div className="w-px h-4 bg-white/20" />

            <a
              href={`tel:${contact.hotline}`}
              className="flex items-center gap-2 hover:text-accent transition-colors font-medium"
            >
              <Phone size={16} />
              <span>{contact.hotline}</span>
            </a>

            <div className="w-px h-4 bg-white/20" />

            <div className="flex items-center gap-2 text-white/80">
              <Clock size={16} />
              <span className="hidden xl:inline">{contact.workingHours}</span>
            </div>

            <div className="w-px h-4 bg-white/20 hidden xl:block" />

            <div className="hidden xl:flex items-center gap-2 text-white/80 max-w-[300px]">
              <MapPin size={16} className="flex-shrink-0" />
              <span className="truncate">{contact.address}</span>
            </div>
          </div>

          {/* Social + Close */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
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
                    className="w-8 h-8 flex items-center justify-center rounded
                             text-white/70 hover:text-white hover:bg-white/10
                             transition-colors"
                    aria-label={socialData.label}
                    title={socialData.label}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            <div className="w-px h-4 bg-white/20" />

            <button
              onClick={() => setIsVisible(false)}
              className="w-8 h-8 flex items-center justify-center rounded
                       text-white/60 hover:text-white hover:bg-white/10
                       transition-colors"
              aria-label="Đóng"
              title="Đóng thanh thông tin"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
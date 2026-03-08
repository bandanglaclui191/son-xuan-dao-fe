import {
  Mail,
  Clock,
  MapPin,
  Facebook,
  Youtube,
  Instagram,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const socialIcons = {
  facebook: Facebook,
  youtube: Youtube,
  instagram: Instagram,
};

export function TopBar() {
  const { contact, social } = siteConfig;

  return (
    <div
      className="hidden lg:block bg-secondary-50 border-b border-secondary/20 text-brand-700 text-sm"
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-9">
        {/* Thông tin liên hệ */}
        <div className="flex items-center divide-x divide-white/20">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 pr-4 hover:text-accent
                       transition-colors"
          >
            <Mail size={13} />
            <span>{contact.email}</span>
          </a>
          <span className="flex items-center gap-1.5 px-4">
            <Clock size={13} />
            <span>{contact.workingHours}</span>
          </span>
          <span className="flex items-center gap-1.5 pl-4">
            <MapPin size={13} />
            <span className="max-w-[250px] truncate">{contact.address}</span>
          </span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-1">
          {Object.entries(social).map(([key, url]) => {
            const Icon = socialIcons[key];
            return (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-full
                           hover:bg-white/15 transition-colors"
                aria-label={key}
              >
                {Icon ? (
                  <Icon size={14} />
                ) : (
                  <span className="text-xs font-bold uppercase">
                    {key.charAt(0)}
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
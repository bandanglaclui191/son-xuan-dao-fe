// PhoneFloat.jsx
"use client";

import { Phone } from "lucide-react";

export function PhoneFloat({ phone }) {
  return (
    <a
      href={`tel:${phone}`}
      className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600
                 rounded-full flex items-center justify-center shadow-lg
                 hover:shadow-xl transition-all animate-pulse"
      aria-label="Gọi điện"
    >
      <Phone size={24} className="text-white" />
    </a>
  );
}
"use client";

import { Search, XCircle } from "lucide-react";

export function ColorSearch({ value, onChange }) {
  return (
    <div className="mb-8">
      <div className="relative max-w-xl">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Tìm kiếm theo tên, mã màu hoặc mã hex..."
          className="w-full px-5 py-3 pl-12 rounded-xl border border-gray-300 
                   focus:border-brand-500 focus:ring-2 focus:ring-brand-200 
                   outline-none transition-all"
        />
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 
                     hover:text-gray-600 transition-colors"
          >
            <XCircle className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
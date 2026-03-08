"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { searchProducts } from "@/data/products";

export function SearchBar({ onClose }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const router = useRouter();

  const suggestions =
    debouncedQuery.length >= 2 ? searchProducts(debouncedQuery).slice(0, 5) : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/san-pham?search=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <div className="border-t bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <form onSubmit={handleSubmit} className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm sản phẩm sơn, mã màu..."
            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl
                       focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </form>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <ul className="mt-3 border rounded-xl divide-y">
            {suggestions.map((product) => (
              <li key={product.id}>
                <button
                  onClick={() => {
                    router.push(`/san-pham/${product.slug}`);
                    onClose();
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 flex justify-between"
                >
                  <span className="font-medium">{product.name}</span>
                  <span className="text-xs text-gray-400">
                    {product.categoryName}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
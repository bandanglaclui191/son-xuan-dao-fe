import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center text-sm text-gray-500 py-4 overflow-x-auto">
      <Link href="/" className="hover:text-brand-600 flex-shrink-0">
        <Home size={16} />
      </Link>

      {items.map((item, i) => (
        <span key={i} className="flex items-center flex-shrink-0">
          <ChevronRight size={14} className="mx-2 text-gray-300" />
          {item.href ? (
            <Link href={item.href} className="hover:text-brand-600 transition">
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
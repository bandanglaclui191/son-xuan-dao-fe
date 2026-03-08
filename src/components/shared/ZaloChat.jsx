// ZaloChat.jsx
"use client";

export function ZaloChat({ phone }) {
  return (
    <a
      href={`https://zalo.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 hover:bg-blue-600
                 rounded-full flex items-center justify-center shadow-lg
                 hover:shadow-xl transition-all group"
      aria-label="Chat Zalo"
    >
      <span className="text-white text-xl font-bold">Z</span>
      <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5
                       rounded-lg shadow text-sm font-medium whitespace-nowrap
                       opacity-0 group-hover:opacity-100 transition pointer-events-none">
        Chat Zalo
      </span>
    </a>
  );
}
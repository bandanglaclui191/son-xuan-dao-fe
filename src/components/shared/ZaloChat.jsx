// ZaloChat.jsx
"use client";

export function ZaloChat({ phone }) {
  return (
    <a
      href={`https://zalo.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0068FF] hover:bg-[#0054CC]
                 rounded-full flex items-center justify-center shadow-lg
                 hover:shadow-xl transition-all group"
      aria-label="Chat Zalo"
    >
      {/* Ping animation */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#0068FF] opacity-30 animate-ping" />
      <svg
        viewBox="0 0 54 54"
        fill="white"
        className="w-8 h-8 relative z-10"
        aria-hidden="true"
      >
        <path d="M27 3C13.745 3 3 13.745 3 27c0 6.745 2.649 12.882 6.97 17.43-.355 2.538-1.358 5.47-2.51 7.57 3.64-1.01 7.518-3.02 9.79-4.71C19.903 48.394 23.378 49 27 49c13.255 0 24-10.745 24-24S40.255 3 27 3zM16.5 31.5l7-10.5H16.5a1.5 1.5 0 0 1 0-3H28a1.5 1.5 0 0 1 1.2 2.4L22.2 30.5H28a1.5 1.5 0 0 1 0 3H16.5a1.5 1.5 0 0 1-1.2-2.4zm13.5 0 7-10.5H30a1.5 1.5 0 0 1 0-3h11.5a1.5 1.5 0 0 1 1.2 2.4L35.7 30.5H41.5a1.5 1.5 0 0 1 0 3H30a1.5 1.5 0 0 1-1.2-2.4z" />
      </svg>
      <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5
                       rounded-lg shadow text-sm font-medium whitespace-nowrap
                       opacity-0 group-hover:opacity-100 transition pointer-events-none">
        Chat Zalo
      </span>
    </a>
  );
}
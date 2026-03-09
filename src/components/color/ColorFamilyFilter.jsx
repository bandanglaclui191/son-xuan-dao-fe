"use client";

export function ColorFamilyFilter({ families, selected, onSelect }) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Lọc theo nhóm màu
      </h3>
      <div className="flex flex-wrap gap-3">
        {/* All button */}
        <button
          onClick={() => onSelect("all")}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selected === "all"
              ? "bg-brand-500 text-white shadow-md"
              : "bg-white text-gray-700 border border-gray-300 hover:border-brand-300 hover:bg-brand-50"
          }`}
        >
          Tất cả
        </button>

        {/* Family buttons */}
        {families.map((family) => (
          <button
            key={family.id}
            onClick={() => onSelect(family.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              selected === family.id
                ? "bg-brand-500 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:border-brand-300 hover:bg-brand-50"
            }`}
          >
            <span
              className="w-5 h-5 rounded border border-gray-300"
              style={{ backgroundColor: family.hex }}
            />
            <span>{family.name}</span>
            <span className="text-xs opacity-70">({family.count})</span>
          </button>
        ))}
      </div>
    </div>
  );
}
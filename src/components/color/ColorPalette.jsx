"use client";

import { useState, useMemo } from "react";
import { ColorCard } from "./ColorCard";
import { ColorFamilyFilter } from "./ColorFamilyFilter";
import { ColorSearch } from "./ColorSearch";
import { ColorDetail } from "./ColorDetail";
import { colors as allColors, colorFamilies } from "@/data/colors";

export function ColorPalette({ initialFamily = "all" }) {
  const [family, setFamily] = useState(initialFamily);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    let result = allColors;

    if (family !== "all") {
      result = result.filter((c) => c.family === family);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.hex.toLowerCase().includes(q)
      );
    }

    return result;
  }, [family, search]);

  return (
    <div>
      <ColorSearch value={search} onChange={setSearch} />

      <ColorFamilyFilter
        families={colorFamilies}
        selected={family}
        onSelect={setFamily}
      />

      <p className="text-sm text-gray-500 mb-6">
        {filtered.length} màu sơn
      </p>

      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
        {filtered.map((color) => (
          <ColorCard
            key={color.id}
            color={color}
            isSelected={selected?.id === color.id}
            onClick={() => setSelected(color)}
          />
        ))}
      </div>

      {selected && (
        <ColorDetail color={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
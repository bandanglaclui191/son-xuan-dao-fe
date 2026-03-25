"use client";

import { useMemo, useState } from "react";
import { BedDouble, House, Lamp, RefreshCw } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { colors, getPopularColors } from "@/data/colors";
import { cn } from "@/lib/utils";

const roomSamples = [
  { id: "living", label: "Phòng khách", defaultColor: "NP-0006", icon: Lamp },
  { id: "bedroom", label: "Phòng ngủ", defaultColor: "NP-0026", icon: BedDouble },
  { id: "exterior", label: "Ngoại thất", defaultColor: "NP-0239", icon: House },
];

const categoryOptions = ["all", "interior", "exterior"];
const toneOptions = ["all", "light", "dark"];

const interiorFamilies = new Set(["trang", "be", "vang", "hong", "tim", "xam"]);
const exteriorFamilies = new Set(["xam", "nau", "xanh-duong", "xanh-la", "den", "do", "cam"]);

function getColorByCode(code) {
  return colors.find((item) => item.code === code) || getPopularColors()[0];
}

function getCategoryByFamily(family) {
  const inInterior = interiorFamilies.has(family);
  const inExterior = exteriorFamilies.has(family);

  if (inInterior && !inExterior) return "interior";
  if (!inInterior && inExterior) return "exterior";
  return "interior";
}

function RoomPreview({ roomId, wallColor }) {
  if (roomId === "living") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#f8f4ee_0%,#f2e8d9_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.45),transparent_32%)]" />
        <div className="absolute inset-x-0 top-0 h-[20%] bg-[#f9f3e8]" />
        <div
          className="absolute inset-x-[8%] top-[18%] h-[52%] rounded-t-[20px] border-[10px] border-white/70 shadow-[inset_0_60px_80px_rgba(255,255,255,0.22)] transition-colors duration-500"
          style={{ backgroundColor: wallColor }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[26%] bg-[#a67c52]" />
        <div className="absolute bottom-[12%] left-[14%] h-[16%] w-[38%] rounded-t-[26px] bg-[#d6c2a8]" />
        <div className="absolute right-[13%] top-[42%] h-[26%] w-[10%] rounded-t-[20px] bg-[#7a5a40]" />
      </div>
    );
  }

  if (roomId === "bedroom") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#f7f2ee_0%,#ece4dd_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(255,255,255,0.4),transparent_30%)]" />
        <div
          className="absolute inset-x-[6%] top-[14%] h-[56%] rounded-t-[22px] border-[10px] border-white/70 shadow-[inset_0_52px_72px_rgba(255,255,255,0.2)] transition-colors duration-500"
          style={{ backgroundColor: wallColor }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#9f7a55]" />
        <div className="absolute bottom-[12%] left-[18%] h-[14%] w-[52%] rounded-t-[22px] bg-[#d9c7b3]" />
        <div className="absolute left-[24%] top-[30%] h-[12%] w-[18%] rounded-[10px] border-[6px] border-[#eee3d6] bg-[#c2daec]" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#d8ecff_0%,#eef6ff_55%,#b4d08c_55%,#97bc71_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.38),transparent_30%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[#8fb66a]" />
      <div className="absolute left-[12%] top-[26%] h-[50%] w-[76%] rounded-t-[26px] rounded-b-[8px] bg-[#f7f1e8] shadow-[0_18px_30px_rgba(38,27,18,0.08)]" />
      <div
        className="absolute left-[15%] top-[29%] h-[38%] w-[70%] rounded-t-[20px] rounded-b-[6px] border-[8px] border-[#efe5d7] shadow-[inset_0_44px_60px_rgba(255,255,255,0.16)] transition-colors duration-500"
        style={{ backgroundColor: wallColor }}
      />
      <div className="absolute left-[21%] top-[16%] h-[18%] w-[58%] [clip-path:polygon(50%_0%,100%_100%,0%_100%)] bg-[#7a4827]" />
      <div className="absolute left-[24%] top-[21%] h-[9%] w-[52%] [clip-path:polygon(50%_0%,100%_100%,0%_100%)] bg-[#643819]" />
      <div className="absolute left-[28%] top-[42%] h-[14%] w-[11%] rounded-[10px] border-[6px] border-[#e6ddcf] bg-[#b9d8ee]" />
      <div className="absolute right-[28%] top-[42%] h-[14%] w-[11%] rounded-[10px] border-[6px] border-[#e6ddcf] bg-[#b9d8ee]" />
      <div className="absolute left-[44%] top-[45%] h-[20%] w-[12%] rounded-t-[10px] border-[8px] border-[#e6ddcf] bg-[#6d452c]" />
    </div>
  );
}

export function ColorMixer() {
  const initialCode = roomSamples[0].defaultColor;
  const [selectedRoomId, setSelectedRoomId] = useState(roomSamples[0].id);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTone, setSelectedTone] = useState("all");
  const [appliedCode, setAppliedCode] = useState(initialCode);
  const [hoverCode, setHoverCode] = useState("");

  const displayedCode = hoverCode || appliedCode;
  const displayedColor = useMemo(() => getColorByCode(displayedCode), [displayedCode]);
  const appliedColor = useMemo(() => getColorByCode(appliedCode), [appliedCode]);

  const filteredColors = useMemo(() => {
    return colors
      .filter((color) => {
        if (selectedCategory === "all") return true;
        return getCategoryByFamily(color.family) === selectedCategory;
      })
      .filter((color) => {
        if (selectedTone === "all") return true;
        if (selectedTone === "light") return color.tone === "light";
        return color.tone === "dark" || color.tone === "medium";
      })
      .slice(0, 72);
  }, [selectedCategory, selectedTone]);

  const handleRoomChange = (roomId) => {
    const room = roomSamples.find((item) => item.id === roomId);
    if (!room) return;
    setSelectedRoomId(room.id);
    setAppliedCode(room.defaultColor);
    setHoverCode("");
  };

  const resetAll = () => {
    setSelectedRoomId(roomSamples[0].id);
    setSelectedCategory("all");
    setSelectedTone("all");
    setAppliedCode(roomSamples[0].defaultColor);
    setHoverCode("");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#f9f2e7_0%,_#f2ebde_42%,_#ece3d2_100%)] text-stone-900">
      <section className="relative overflow-hidden border-b border-stone-200/80 bg-white/85 backdrop-blur-sm">
        <div className="absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#c47c3a]/10 blur-3xl" />
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-[#4d7ca8]/10 blur-3xl" />
        <div className="container mx-auto px-4 pb-8 pt-28 lg:pb-10 lg:pt-32">
          <Breadcrumb
            className="mb-5"
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Bảng màu", href: "/colors" },
              { label: "Phối màu sơn" },
            ]}
          />
          <div className="relative rounded-[28px] border border-stone-200/70 bg-gradient-to-br from-white to-[#fbf6ee] p-5 shadow-[0_18px_45px_rgba(76,52,31,0.08)] md:p-8">
            <h1 className="text-3xl font-black tracking-tight md:text-5xl">Phối Màu Sơn Trực Quan</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-stone-600 md:text-base">
              Hover để xem thử nhanh, click để áp dụng cố định lên tường. Giao diện tối giản,
              dễ dùng trên cả desktop và mobile.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 lg:py-10">
        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <div className="rounded-[28px] border border-stone-200/80 bg-white p-4 shadow-[0_16px_42px_rgba(52,37,24,0.08)] md:p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {roomSamples.map((room) => {
                const active = room.id === selectedRoomId;
                const Icon = room.icon;
                return (
                  <button
                    key={room.id}
                    onClick={() => handleRoomChange(room.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                      active
                        ? "bg-stone-900 text-white shadow-lg shadow-stone-900/20"
                        : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                    )}
                  >
                    <Icon size={15} />
                    {room.label}
                  </button>
                );
              })}
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-stone-200 bg-stone-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]">
              <RoomPreview roomId={selectedRoomId} wallColor={displayedColor.hex} />
              <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-stone-700 shadow-md">
                {displayedColor.code} - {displayedColor.name}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-stone-200/80 bg-white p-4 shadow-[0_16px_42px_rgba(52,37,24,0.08)] md:p-6">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-400">
                  Màu đã chọn
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <span
                    className="h-10 w-10 rounded-xl border border-stone-200"
                    style={{ backgroundColor: appliedColor.hex }}
                  />
                  <p className="text-sm font-semibold text-stone-800">
                    {appliedColor.name} ({appliedColor.code})
                  </p>
                </div>
              </div>
              <button
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:bg-stone-100"
              >
                <RefreshCw size={15} />
                Đặt lại
              </button>
            </div>

            <div className="mb-4 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-400">
                  Phân loại
                </p>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedCategory(option)}
                    className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                        selectedCategory === option
                          ? "bg-[#9b602a] text-white shadow-md shadow-[#9b602a]/25"
                          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      )}
                    >
                      {option === "all"
                        ? "Tất cả"
                        : option === "interior"
                          ? "Nội thất"
                          : "Ngoại thất"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-400">
                  Tông màu
                </p>
                <div className="flex flex-wrap gap-2">
                  {toneOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedTone(option)}
                    className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                        selectedTone === option
                          ? "bg-[#9b602a] text-white shadow-md shadow-[#9b602a]/25"
                          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      )}
                    >
                      {option === "all" ? "Tất cả" : option === "light" ? "Sáng" : "Tối"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
              {filteredColors.map((color) => {
                const active = color.code === appliedCode;
                return (
                  <button
                    key={color.code}
                    onMouseEnter={() => setHoverCode(color.code)}
                    onMouseLeave={() => setHoverCode("")}
                    onClick={() => {
                      setAppliedCode(color.code);
                      setHoverCode("");
                    }}
                    className={cn(
                      "group relative overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
                      active
                        ? "border-[#9b602a] shadow-md shadow-[#9b602a]/20 ring-1 ring-[#9b602a]/20"
                        : "border-stone-200"
                    )}
                    aria-label={`${color.name} ${color.code}`}
                  >
                    <div
                      className="h-12 w-full transition-colors duration-300 sm:h-14"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="px-2 py-1.5 text-[10px] font-semibold text-stone-700 sm:text-xs">
                      {color.code}
                    </div>
                    <div className="pointer-events-none absolute inset-x-1 bottom-8 rounded-md bg-black/80 px-1.5 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {color.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

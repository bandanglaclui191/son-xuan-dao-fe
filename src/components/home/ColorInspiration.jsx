"use client";

import { useState } from "react";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Palette } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { useColorStore } from "@/store/useColorStore";
import { getJson } from "@/lib/api";

// Gợi ý phối màu
const colorCombos = [
  {
    id: 1,
    name: "Hiện Đại Tối Giản",
    style: "Minimalist",
    colors: ["#FFFFFF", "#F5F5F5", "#9E9E9E", "#333333"],
    image: "/images/colors/combo-minimal.jpg",
  },
  {
    id: 2,
    name: "Ấm Cúng Cổ Điển",
    style: "Classic Warm",
    colors: ["#F5E6CA", "#D2B48C", "#8B4513", "#FFFFF0"],
    image: "/images/colors/combo-classic.jpg",
  },
  {
    id: 3,
    name: "Tươi Mát Tự Nhiên",
    style: "Fresh Natural",
    colors: ["#98FB98", "#87CEEB", "#FFFFFF", "#F5E6CA"],
    image: "/images/colors/combo-natural.jpg",
  },
  {
    id: 4,
    name: "Sang Trọng Đẳng Cấp",
    style: "Luxury",
    colors: ["#001F54", "#FFD700", "#FFFFFF", "#333333"],
    image: "/images/colors/combo-luxury.jpg",
  },
];

export function ColorInspiration() {
  const [activeTab, setActiveTab] = useState("popular"); // popular | families | combos
  const [popularColors, setPopularColors] = useState([]);
  const [colorFamilies, setColorFamilies] = useState([]);
  const { toggleFavorite, isFavorite } = useColorStore();

  useEffect(() => {
    let isMounted = true;

    async function loadColors() {
      try {
        const [popularData, familiesData] = await Promise.all([
          getJson("/api/colors/popular", { cache: "no-store" }),
          getJson("/api/color-families", { cache: "no-store" }),
        ]);

        if (isMounted) {
          setPopularColors(Array.isArray(popularData) ? popularData : []);
          setColorFamilies(Array.isArray(familiesData) ? familiesData : []);
        }
      } catch {
        if (isMounted) {
          setPopularColors([]);
          setColorFamilies([]);
        }
      }
    }

    loadColors();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Cảm Hứng Màu Sắc"
          subtitle="Khám phá 1000+ màu sơn và tìm gam màu hoàn hảo cho ngôi nhà bạn"
        />

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 mt-10 mb-8">
          {[
            { id: "popular", label: "Màu Phổ Biến" },
            { id: "families", label: "Nhóm Màu" },
            { id: "combos", label: "Gợi Ý Phối Màu" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${activeTab === tab.id
                  ? "bg-brand-600 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab: Màu Phổ Biến */}
        {activeTab === "popular" && (
          <div>
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
              {popularColors.map((color) => (
                <div key={color.id} className="group relative">
                  {/* Ô màu */}
                  <Link
                    href={`/bang-mau?color=${color.code}`}
                    className="block"
                  >
                    <div
                      className="aspect-square rounded-xl shadow-sm border border-gray-200
                                 group-hover:shadow-lg group-hover:scale-105
                                 transition-all duration-200"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="mt-1.5 text-xs font-medium text-gray-800 truncate">
                      {color.name}
                    </p>
                    <p className="text-[10px] text-gray-400">{color.code}</p>
                  </Link>

                  {/* Nút yêu thích */}
                  <button
                    onClick={() => toggleFavorite(color)}
                    className="absolute top-1.5 right-1.5 p-1 bg-white/80 rounded-full
                               opacity-0 group-hover:opacity-100 transition shadow-sm"
                    title="Yêu thích"
                  >
                    <Heart
                      size={14}
                      className={
                        isFavorite(color.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-400"
                      }
                    />
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/bang-mau"
                className="inline-flex items-center gap-2 text-brand-600
                           hover:text-brand-700 font-semibold transition"
              >
                Xem tất cả bảng màu
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}

        {/* Tab: Nhóm Màu */}
        {activeTab === "families" && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {colorFamilies.map((family) => (
              <Link
                key={family.id}
                href={`/bang-mau/${family.id}`}
                className="group text-center"
              >
                <div
                  className="w-full aspect-square rounded-2xl shadow-sm border-2
                             border-gray-100 group-hover:shadow-lg group-hover:scale-105
                             group-hover:border-brand-300 transition-all duration-200"
                  style={{ backgroundColor: family.hex }}
                />
                <h3 className="mt-3 font-semibold text-gray-900 group-hover:text-brand-600 transition">
                  {family.name}
                </h3>
                <p className="text-xs text-gray-400">{family.count} màu</p>
              </Link>
            ))}
          </div>
        )}

        {/* Tab: Gợi Ý Phối Màu */}
        {activeTab === "combos" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {colorCombos.map((combo) => (
                <div
                  key={combo.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm
                             hover:shadow-lg transition-all border border-gray-100 group"
                >
                  {/* Preview màu */}
                  <div className="flex h-32">
                    {combo.colors.map((hex, i) => (
                      <div
                        key={i}
                        className="flex-1 first:rounded-tl-2xl last:rounded-tr-2xl"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition">
                      {combo.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{combo.style}</p>

                    {/* Mã màu */}
                    <div className="flex items-center gap-2 mt-3">
                      {combo.colors.map((hex, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <span
                            className="w-4 h-4 rounded-full border border-gray-200"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="text-[10px] text-gray-400 uppercase">
                            {hex}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/bang-mau/phoi-mau"
                className="inline-flex items-center gap-2 bg-brand-600
                           hover:bg-brand-700 text-white px-8 py-3 rounded-full
                           font-semibold transition shadow-md"
              >
                <Palette size={20} className="mr-1" />
                Thử Phối Màu Online
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
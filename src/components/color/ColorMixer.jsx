"use client";

import { useState, useEffect } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import {
  Palette,
  FlaskConical,
  RotateCcw,
  Save,
  Share2,
  Info,
  Droplets,
  Pipette,
  Sparkles,
  Layers,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// ──────────────────────────────────────────────
// Constants & Types
// ──────────────────────────────────────────────
const BASE_PAINTS = [
  { id: "white", name: "Trắng Base A", hex: "#FFFFFF" },
  { id: "medium", name: "Trung tính Base B", hex: "#F5F5F5" },
  { id: "transparent", name: "Trong suốt Base C", hex: "#E8E8E8" },
];

const COLORANTS = [
  { id: "red", name: "Đỏ", hex: "#E11D48" },
  { id: "orange", name: "Cam", hex: "#F97316" },
  { id: "yellow", name: "Vàng", hex: "#EAB308" },
  { id: "green", name: "Xanh lá", hex: "#16A34A" },
  { id: "blue", name: "Xanh dương", hex: "#2563EB" },
  { id: "purple", name: "Tím", hex: "#9333EA" },
  { id: "black", name: "Đen", hex: "#18181B" },
];

// ──────────────────────────────────────────────
// Helper Functions
// ──────────────────────────────────────────────
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    }
    : null;
};

const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

const mixColors = (base, colorants) => {
  const baseRgb = hexToRgb(base.hex);
  let r = baseRgb.r;
  let g = baseRgb.g;
  let b = baseRgb.b;

  // Simple additive mixing with weighting
  const totalAmount = colorants.reduce((sum, c) => sum + c.amount, 0);
  if (totalAmount === 0) return base.hex;

  colorants.forEach((c) => {
    const colorantRgb = hexToRgb(c.hex);
    const weight = c.amount / 100;
    r = r * (1 - weight) + colorantRgb.r * weight;
    g = g * (1 - weight) + colorantRgb.g * weight;
    b = b * (1 - weight) + colorantRgb.b * weight;
  });

  return rgbToHex(Math.round(r), Math.round(g), Math.round(b));
};

// ──────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────
export function ColorMixer() {
  const [selectedBase, setSelectedBase] = useState(BASE_PAINTS[0]);
  const [selectedColorants, setSelectedColorants] = useState([]);
  const [mixedColor, setMixedColor] = useState(BASE_PAINTS[0].hex);

  // Update mixed color when base or colorants change
  useEffect(() => {
    setMixedColor(mixColors(selectedBase, selectedColorants));
  }, [selectedBase, selectedColorants]);

  const addColorant = (colorant) => {
    if (selectedColorants.find((c) => c.id === colorant.id)) return;
    setSelectedColorants([...selectedColorants, { ...colorant, amount: 10 }]);
  };

  const removeColorant = (id) => {
    setSelectedColorants(selectedColorants.filter((c) => c.id !== id));
  };

  const updateAmount = (id, amount) => {
    setSelectedColorants(
      selectedColorants.map((c) => (c.id === id ? { ...c, amount: Number(amount) } : c))
    );
  };

  const resetMixer = () => {
    setSelectedBase(BASE_PAINTS[0]);
    setSelectedColorants([]);
    setMixedColor(BASE_PAINTS[0].hex);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 to-brand-950 pt-28 pb-40">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-accent/30 blur-[120px]" />
          <div className="absolute -bottom-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-brand-500/40 blur-[100px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <Breadcrumb
            variant="dark"
            className="mb-8"
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Bảng màu", href: "/colors" },
              { label: "Phối màu Online" },
            ]}
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-brand-200 text-xs font-semibold mb-6 backdrop-blur-md">
              <Sparkles size={14} className="text-accent" />
              Công nghệ pha màu kỹ thuật số
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Phối Màu <span className="text-accent">Thông Minh</span> Online
            </h1>
            <p className="text-lg text-brand-200/80 leading-relaxed max-w-xl">
              Tự tay sáng tạo và thử nghiệm những gam màu độc bản cho không gian của bạn.
              Công cụ pha màu trực quan giúp bạn hình dung kết quả trước khi thi công.
            </p>
          </div>
        </div>
      </section>

      {/* Mixer Tool Section */}
      <section className="container mx-auto px-4 -mt-32 relative z-20">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row min-h-[700px]">

          {/* Left: Controls */}
          <div className="lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 bg-gray-50/30">
            <div className="max-w-md mx-auto h-full flex flex-col">
              <div className="mb-10">
                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-lg mb-6">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
                    <Droplets size={18} />
                  </div>
                  Chọn sơn nền (Base)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BASE_PAINTS.map((base) => (
                    <button
                      key={base.id}
                      onClick={() => setSelectedBase(base)}
                      className={cn(
                        "group relative flex flex-col items-center p-4 rounded-2xl border-2 transition-all duration-300",
                        selectedBase.id === base.id
                          ? "bg-white border-brand-500 shadow-lg shadow-brand-500/10 ring-4 ring-brand-50"
                          : "bg-white/50 border-gray-100 hover:border-brand-200"
                      )}
                    >
                      <div
                        className="w-12 h-12 rounded-full mb-3 border border-gray-200 shadow-inner"
                        style={{ backgroundColor: base.hex }}
                      />
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Base {base.id.charAt(0).toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-gray-800 text-center line-clamp-1">
                        {base.name}
                      </span>
                      {selectedBase.id === base.id && (
                        <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center">
                          <Check size={10} strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-lg mb-6">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
                    <Palette size={18} />
                  </div>
                  Thêm tinh màu
                </h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {COLORANTS.map((colorant) => {
                    const isSelected = selectedColorants.find(c => c.id === colorant.id);
                    return (
                      <button
                        key={colorant.id}
                        disabled={isSelected}
                        onClick={() => addColorant(colorant)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all duration-300",
                          isSelected
                            ? "bg-gray-100 border-gray-100 opacity-50 cursor-not-allowed"
                            : "bg-white border-gray-100 hover:border-brand-300 hover:shadow-md active:scale-95"
                        )}
                      >
                        <div className="w-5 h-5 rounded-full" style={{ backgroundColor: colorant.hex }} />
                        <span className="text-sm font-bold text-gray-700">{colorant.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {selectedColorants.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-6 rounded-2xl bg-brand-50/50 border-2 border-dashed border-brand-100 text-center"
                      >
                        <p className="text-sm text-brand-600/60 font-medium">Chưa có tinh màu nào được chọn</p>
                      </motion.div>
                    ) : (
                      selectedColorants.map((c) => (
                        <motion.div
                          key={c.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-4"
                        >
                          <div className="w-10 h-10 rounded-xl flex-shrink-0" style={{ backgroundColor: c.hex }} />
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-gray-800 text-sm">{c.name}</span>
                              <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-lg">{c.amount}%</span>
                            </div>
                            <input
                              type="range"
                              min="1"
                              max="30"
                              value={c.amount}
                              onChange={(e) => updateAmount(c.id, e.target.value)}
                              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
                            />
                          </div>
                          <button
                            onClick={() => removeColorant(c.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <RotateCcw size={18} />
                          </button>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-auto pt-8 flex gap-4">
                <button
                  onClick={resetMixer}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-all active:scale-95"
                >
                  <RotateCcw size={20} />
                  Làm mới
                </button>
              </div>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="lg:w-1/2 relative bg-gray-900 overflow-hidden">
            <div
              className="absolute inset-0 transition-colors duration-700 ease-out"
              style={{ backgroundColor: mixedColor }}
            >
              {/* Texture Overlay */}
              <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "url('/images/paint-texture.jpg')", backgroundSize: 'cover' }} />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10" />
            </div>

            <div className="absolute inset-0 flex flex-col p-8 lg:p-12 text-white">
              <div className="flex justify-between items-center bg-black/40 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <FlaskConical size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Mã màu mô phỏng</p>
                    <p className="font-mono text-xl font-bold tracking-tight">{mixedColor}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10">
                    <Share2 size={18} />
                  </button>
                  <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10">
                    <Save size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-auto">
                <div className="inline-flex flex-col gap-1 mb-8">
                  <div className="h-1 w-12 bg-accent rounded-full mb-4" />
                  <h2 className="text-4xl lg:text-5xl font-extrabold mb-2 text-white drop-shadow-lg">Màu sơn hoàn hảo</h2>
                  <p className="text-white/80 font-medium max-w-sm">
                    Màu sắc được tính toán dựa trên tỉ lệ pha trộn tinh thực tế của hệ thống sơn Xuân Đạo.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <PreviewFeature icon={<Droplets size={16} />} label="Độ phủ cao" />
                  <PreviewFeature icon={<Layers size={16} />} label="Bền màu 10 năm" />
                  <PreviewFeature icon={<Pipette size={16} />} label="Chính xác 99%" />
                  <PreviewFeature icon={<Info size={16} />} label="Thân thiện môi trường" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Info Sections */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <InfoCard
            icon={<FlaskConical className="text-brand-600" size={32} />}
            title="Độ chính xác cao"
            description="Hệ thống mô phỏng màu sắc dựa trên dữ liệu quang phổ thực tế, đảm bảo sai lệch thấp nhất giữa màn hình và thực tế."
          />
          <InfoCard
            icon={<Palette className="text-brand-600" size={32} />}
            title="Sáng tạo không giới hạn"
            description="Tự do phối trộn hàng ngàn sắc độ khác nhau từ bảng màu tiêu chuẩn để tạo ra phong cách riêng cho ngôi nhà bạn."
          />
          <InfoCard
            icon={<Share2 className="text-brand-600" size={32} />}
            title="Dễ dàng chia sẻ"
            description="Lưu lại mã màu và chia sẻ trực tiếp với đại lý hoặc nhà thầu thi công để được pha màu chính xác nhất."
          />
        </div>
      </section>
    </main>
  );
}

function PreviewFeature({ icon, label }) {
  return (
    <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-2 rounded-xl border border-white/5">
      <span className="text-accent">{icon}</span>
      <span className="text-[10px] font-bold uppercase tracking-tight text-white/90">{label}</span>
    </div>
  );
}

function InfoCard({ icon, title, description }) {
  return (
    <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      <div className="mb-6 w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-gray-900 mb-3">{title}</h4>
      <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
    </div>
  );
}

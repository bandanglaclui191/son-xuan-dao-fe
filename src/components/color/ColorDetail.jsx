"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, CheckCircle2, Copy, Check, Star } from "lucide-react";

export function ColorDetail({ color, onClose }) {
  const [copied, setCopied] = useState(false);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 
                   hover:bg-white shadow-lg flex items-center justify-center 
                   transition-all hover:scale-110"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Color Preview */}
        <div
          className="h-64 rounded-t-2xl relative"
          style={{ backgroundColor: color.hex }}
        >
          {color.isPopular && (
            <span className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-yellow-700" />
              Phổ biến
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {color.name}
          </h2>
          <p className="text-lg text-gray-500 mb-6">Mã: {color.code}</p>

          {/* Color Info */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <InfoBox
              label="Mã màu HEX"
              value={color.hex}
              onCopy={() => copyToClipboard(color.hex)}
              copied={copied}
            />
            <InfoBox label="Mã sản phẩm" value={color.code} />
            <InfoBox
              label="Nhóm màu"
              value={color.family.replace("-", " ")}
            />
            <InfoBox
              label="Tông màu"
              value={
                color.tone === "light"
                  ? "Sáng"
                  : color.tone === "medium"
                  ? "Trung bình"
                  : "Tối"
              }
            />
          </div>

          {/* Specifications */}
          <div className="border-t pt-6 mb-6">
            <h3 className="font-semibold text-lg mb-4">Thông số kỹ thuật</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Độ phủ: 12-14 m²/lít</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Thời gian khô: 2-4 giờ</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Bảo hành: 10 năm</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Không mùi, an toàn cho sức khỏe</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Link href="/products" className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors text-center">
              Đặt mua ngay
            </Link>
            <Link href="/contact" className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-xl transition-colors text-center">
              Tư vấn miễn phí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value, onCopy, copied }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <div className="flex items-center justify-between">
        <p className="font-semibold text-gray-900">{value}</p>
        {onCopy && (
          <button
            onClick={onCopy}
            className="text-brand-500 hover:text-brand-600 transition-colors"
            title="Copy"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-500" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
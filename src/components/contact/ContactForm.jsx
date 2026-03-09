"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, User, Phone, Mail, FileText, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const subjects = [
    { value: "", label: "-- Chọn chủ đề --" },
    { value: "tu-van", label: "Tư vấn chọn sơn" },
    { value: "bao-gia", label: "Yêu cầu báo giá" },
    { value: "ky-thuat", label: "Hỗ trợ kỹ thuật" },
    { value: "khieu-nai", label: "Khiếu nại / Góp ý" },
    { value: "hop-tac", label: "Hợp tác kinh doanh" },
    { value: "dai-ly", label: "Đăng ký đại lý" },
    { value: "khac", label: "Khác" },
];

const initialForm = {
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
};

export function ContactForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | loading | success | error
    const [focused, setFocused] = useState(null);

    const validate = () => {
        const errs = {};

        if (!form.name.trim() || form.name.trim().length < 2)
            errs.name = "Vui lòng nhập họ tên (ít nhất 2 ký tự)";

        if (!form.phone.trim()) errs.phone = "Vui lòng nhập số điện thoại";
        else if (!/^(0[1-9])\d{8}$/.test(form.phone.trim().replace(/\s/g, '')))
            errs.phone = "Số điện thoại không hợp lệ (VD: 0938 619 734)";

        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            errs.email = "Email không hợp lệ";

        if (!form.subject) errs.subject = "Vui lòng chọn chủ đề";

        if (!form.message.trim() || form.message.trim().length < 10)
            errs.message = "Nội dung phải có ít nhất 10 ký tự";

        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");

        // Giả lập gửi (thay bằng API thật sau)
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            // const res = await fetch("/api/contact", { method: "POST", ... })
            setStatus("success");
            setForm(initialForm);
        } catch {
            setStatus("error");
        }
    };

    // ===== SUCCESS STATE =====
    if (status === "success") {
        return (
            <div className="bg-white border border-gray-100 rounded-3xl shadow-lg p-8 md:p-12 text-center">
                <div
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center
                     mx-auto mb-6 animate-bounce"
                >
                    <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Gửi Thành Công!
                </h3>
                <p className="text-gray-500 max-w-md mx-auto mb-8">
                    Cảm ơn bạn đã liên hệ. Đội ngũ chúng tôi sẽ phản hồi trong vòng
                    <strong className="text-gray-900"> 24 giờ làm việc</strong>.
                </p>
                <button
                    onClick={() => setStatus("idle")}
                    className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3
                     rounded-xl font-semibold transition active:scale-95"
                >
                    Gửi tin nhắn khác
                </button>
            </div>
        );
    }

    // ===== FORM =====
    return (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-lg p-6 md:p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    Gửi Tin Nhắn
                </h2>
                <p className="text-gray-500 text-sm">
                    Điền thông tin bên dưới, chúng tôi sẽ liên hệ bạn sớm nhất.
                </p>
            </div>

            {/* Error Banner */}
            {status === "error" && (
                <div
                    className="flex items-center gap-3 bg-red-50 border border-red-200
                     text-red-700 px-4 py-3 rounded-xl mb-6 text-sm"
                >
                    <AlertCircle size={18} />
                    <span>Đã xảy ra lỗi, vui lòng thử lại sau.</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row: Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <User size={14} className="text-gray-400" />
                            Họ và tên <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            onFocus={() => setFocused("name")}
                            onBlur={() => setFocused(null)}
                            placeholder="Nguyễn Văn A"
                            className={cn(
                                "w-full px-4 py-3 rounded-xl border-2 transition-all outline-none",
                                errors.name
                                    ? "border-red-400 bg-red-50/50"
                                    : focused === "name"
                                        ? "border-brand-500 ring-4 ring-brand-500/10 bg-white"
                                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                            )}
                        />
                        {errors.name && (
                            <p className="flex items-center gap-1 text-red-500 text-xs mt-1.5">
                                <AlertCircle size={12} /> {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <Phone size={14} className="text-gray-400" />
                            Số điện thoại <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            onFocus={() => setFocused("phone")}
                            onBlur={() => setFocused(null)}
                            placeholder="0938 619 734"
                            className={cn(
                                "w-full px-4 py-3 rounded-xl border-2 transition-all outline-none",
                                errors.phone
                                    ? "border-red-400 bg-red-50/50"
                                    : focused === "phone"
                                        ? "border-brand-500 ring-4 ring-brand-500/10 bg-white"
                                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                            )}
                        />
                        {errors.phone && (
                            <p className="flex items-center gap-1 text-red-500 text-xs mt-1.5">
                                <AlertCircle size={12} /> {errors.phone}
                            </p>
                        )}
                    </div>
                </div>

                {/* Row: Email + Subject */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <Mail size={14} className="text-gray-400" />
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            onFocus={() => setFocused("email")}
                            onBlur={() => setFocused(null)}
                            placeholder="email@example.com"
                            className={cn(
                                "w-full px-4 py-3 rounded-xl border-2 transition-all outline-none",
                                errors.email
                                    ? "border-red-400 bg-red-50/50"
                                    : focused === "email"
                                        ? "border-brand-500 ring-4 ring-brand-500/10 bg-white"
                                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                            )}
                        />
                        {errors.email && (
                            <p className="flex items-center gap-1 text-red-500 text-xs mt-1.5">
                                <AlertCircle size={12} /> {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Subject */}
                    <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <FileText size={14} className="text-gray-400" />
                            Chủ đề <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            onFocus={() => setFocused("subject")}
                            onBlur={() => setFocused(null)}
                            className={cn(
                                "w-full px-4 py-3 rounded-xl border-2 transition-all outline-none appearance-none",
                                "bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%239ca3af%27 stroke-width=%272%27%3e%3cpath d=%27M6 9l6 6 6-6%27/%3e%3c/svg%3e')]",
                                "bg-[length:20px] bg-[right_12px_center] bg-no-repeat",
                                errors.subject
                                    ? "border-red-400 bg-red-50/50"
                                    : focused === "subject"
                                        ? "border-brand-500 ring-4 ring-brand-500/10 bg-white"
                                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                            )}
                        >
                            {subjects.map((s) => (
                                <option key={s.value} value={s.value}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                        {errors.subject && (
                            <p className="flex items-center gap-1 text-red-500 text-xs mt-1.5">
                                <AlertCircle size={12} /> {errors.subject}
                            </p>
                        )}
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                        <MessageSquare size={14} className="text-gray-400" />
                        Nội dung <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        rows={5}
                        placeholder="Mô tả nhu cầu của bạn: loại sơn, diện tích, màu sắc mong muốn..."
                        className={cn(
                            "w-full px-4 py-3 rounded-xl border-2 transition-all outline-none resize-none",
                            errors.message
                                ? "border-red-400 bg-red-50/50"
                                : focused === "message"
                                    ? "border-brand-500 ring-4 ring-brand-500/10 bg-white"
                                    : "border-gray-200 bg-gray-50 hover:border-gray-300"
                        )}
                    />
                    <div className="flex items-center justify-between mt-1.5">
                        {errors.message ? (
                            <p className="flex items-center gap-1 text-red-500 text-xs">
                                <AlertCircle size={12} /> {errors.message}
                            </p>
                        ) : (
                            <span />
                        )}
                        <span className="text-xs text-gray-400">
                            {form.message.length}/2000
                        </span>
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className={cn(
                        "w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl",
                        "text-white font-semibold text-lg transition-all duration-200",
                        "shadow-lg active:scale-[0.98]",
                        status === "loading"
                            ? "bg-gray-400 cursor-not-allowed shadow-none"
                            : "bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30"
                    )}
                >
                    {status === "loading" ? (
                        <>
                            <svg
                                className="animate-spin h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                />
                            </svg>
                            Đang gửi...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Gửi Tin Nhắn
                        </>
                    )}
                </button>

                {/* Privacy note */}
                <p className="text-xs text-gray-400 text-center">
                    Bằng việc gửi tin nhắn, bạn đồng ý với{" "}
                    <a href="#" className="text-brand-600 hover:underline">
                        chính sách bảo mật
                    </a>{" "}
                    của chúng tôi.
                </p>
            </form>
        </div>
    );
}
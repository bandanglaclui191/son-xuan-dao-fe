"use client";

import { useState } from "react";
import { CheckCircle2, Lightbulb, AlertTriangle, ChevronDown, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";

export function GuideSteps({ steps }) {
    const [completedSteps, setCompletedSteps] = useState([]);
    const [expandedStep, setExpandedStep] = useState(1);

    const toggleComplete = (order) => {
        setCompletedSteps((prev) =>
            prev.includes(order) ? prev.filter((s) => s !== order) : [...prev, order]
        );
    };

    const progress = Math.round((completedSteps.length / steps.length) * 100);

    return (
        <div className="mb-10">
            {/* Header + Progress */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Các bước thực hiện</h2>
                <div className="flex items-center gap-3">
                    <div className="hidden sm:block w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className="text-sm text-gray-500 font-medium">
                        {completedSteps.length}/{steps.length}
                    </span>
                </div>
            </div>

            {/* Steps */}
            <div className="space-y-4">
                {steps.map((step) => {
                    const isCompleted = completedSteps.includes(step.order);
                    const isExpanded = expandedStep === step.order;

                    return (
                        <div
                            key={step.order}
                            id={`step-${step.order}`}
                            className={cn(
                                "border rounded-2xl overflow-hidden transition-all duration-300",
                                isCompleted
                                    ? "border-green-200 bg-green-50/30"
                                    : isExpanded
                                        ? "border-brand-200 bg-brand-50/20 shadow-md"
                                        : "border-gray-200 bg-white hover:border-gray-300"
                            )}
                        >
                            {/* Header */}
                            <button
                                onClick={() => setExpandedStep(isExpanded ? null : step.order)}
                                className="w-full flex items-center gap-4 p-5 text-left"
                            >
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleComplete(step.order);
                                    }}
                                    className="flex-shrink-0 cursor-pointer"
                                    role="button"
                                    tabIndex={0}
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 size={28} className="text-green-500 fill-green-500" />
                                    ) : (
                                        <div
                                            className={cn(
                                                "w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition",
                                                isExpanded
                                                    ? "border-brand-500 text-brand-600 bg-brand-50"
                                                    : "border-gray-300 text-gray-400"
                                            )}
                                        >
                                            {step.order}
                                        </div>
                                    )}
                                </div>

                                <h3
                                    className={cn(
                                        "flex-1 font-semibold text-lg transition",
                                        isCompleted ? "text-green-700 line-through decoration-2" : "text-gray-900"
                                    )}
                                >
                                    {step.title}
                                </h3>

                                <ChevronDown
                                    size={20}
                                    className={cn(
                                        "text-gray-400 transition-transform duration-300 flex-shrink-0",
                                        isExpanded ? "rotate-180" : ""
                                    )}
                                />
                            </button>

                            {/* Body */}
                            <div
                                className={cn(
                                    "overflow-hidden transition-all duration-300",
                                    isExpanded ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                                )}
                            >
                                <div className="px-5 pb-6 pt-0 ml-11">
                                    {step.image && (
                                        <div className="mb-5 rounded-xl overflow-hidden bg-gray-100 aspect-video">
                                            <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                                        </div>
                                    )}

                                    <p className="text-gray-600 leading-relaxed mb-5 whitespace-pre-line">
                                        {step.content}
                                    </p>

                                    {step.tips?.length > 0 && (
                                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
                                            <p className="flex items-center gap-2 text-sm font-semibold text-blue-700 mb-2">
                                                <Lightbulb size={16} /> Mẹo hay
                                            </p>
                                            <ul className="space-y-1.5">
                                                {step.tips.map((tip, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                                                        {tip}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {step.warnings?.length > 0 && (
                                        <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                                            <p className="flex items-center gap-2 text-sm font-semibold text-red-700 mb-2">
                                                <AlertTriangle size={16} /> Lưu ý quan trọng
                                            </p>
                                            <ul className="space-y-1.5">
                                                {step.warnings.map((w, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-red-800">
                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-red-400 flex-shrink-0" />
                                                        {w}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {step.order < steps.length && (
                                        <button
                                            onClick={() => {
                                                toggleComplete(step.order);
                                                setExpandedStep(step.order + 1);
                                            }}
                                            className="mt-5 flex items-center gap-2 bg-brand-600 hover:bg-brand-700
                                 text-white px-5 py-2.5 rounded-xl text-sm font-semibold
                                 transition active:scale-95"
                                        >
                                            <CheckCircle2 size={16} /> Hoàn thành & Bước tiếp theo
                                        </button>
                                    )}

                                    {step.order === steps.length && (
                                        <button
                                            onClick={() => toggleComplete(step.order)}
                                            className="mt-5 flex items-center gap-2 bg-green-600 hover:bg-green-700
                                 text-white px-5 py-2.5 rounded-xl text-sm font-semibold
                                 transition active:scale-95"
                                        >
                                            <CheckCircle2 size={16} /> Hoàn thành tất cả! <PartyPopper size={16} className="inline-block ml-1" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Done Banner */}
            {completedSteps.length === steps.length && (
                <div className="mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-6 text-center animate-fadeIn">
                    <PartyPopper size={40} className="mx-auto mb-2 text-white" strokeWidth={1.5} />
                    <p className="text-xl font-bold mb-1">Chúc mừng! Bạn đã hoàn thành tất cả</p>
                    <p className="text-green-100 text-sm">Chúc bạn có bức tường sơn hoàn hảo!</p>
                </div>
            )}
        </div>
    );
}
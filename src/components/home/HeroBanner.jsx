"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getJson } from "@/lib/api";
import { banners } from "@/data/banners";

export function HeroBanner() {
  // const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  // useEffect(() => {
  //   let isMounted = true;

  //   async function loadBanners() {
  //     try {
  //       const data = await getJson("/api/banners", { cache: "no-store" });
  //       if (isMounted) {
  //         setBanners(Array.isArray(data.data) ? data.data : []);
  //       }
  //     } catch {
  //       if (isMounted) {
  //         setBanners([]);
  //       }
  //     } finally {
  //       if (isMounted) {
  //         setIsLoading(false);
  //       }
  //     }
  //   }

  //   loadBanners();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  const hasBanners = banners.length > 0;
  console.log(banners, hasBanners);
  
  const currentIndex = hasBanners ? current % banners.length : 0;

  useEffect(() => {
    if (!hasBanners) {
      return;
    }

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [hasBanners, banners.length]);

  if (!hasBanners && isLoading) {
    return <section className="relative h-[450px] md:h-[550px] lg:h-[650px]" />;
  }

  if (!hasBanners) {
    return null;
  }

  const slide = banners[currentIndex];

  const prev = () =>
    setCurrent((c) => (c - 1 + banners.length) % banners.length);
  const next = () => setCurrent((c) => (c + 1) % banners.length);

  return (
    <section className="relative h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden">
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover transition-all duration-700"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl text-white">
          <p className="text-sm md:text-base font-medium text-accent-light mb-2 tracking-wide">
            {slide.subtitle}
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            {slide.title}
          </h1>
          <p className="text-base md:text-lg text-gray-200 mb-8">
            {slide.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={slide.cta.href}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3
                         rounded-full font-semibold transition"
            >
              {slide.cta.label}
            </Link>
            <Link
              href={slide.ctaSecondary.href}
              className="border-2 border-white text-white hover:bg-white
                         hover:text-gray-900 px-8 py-3 rounded-full
                         font-semibold transition"
            >
              {slide.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20
                   hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20
                   hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === currentIndex ? "bg-white w-8" : "bg-white/50 w-2.5"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
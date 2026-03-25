"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchPublicBanners, getImageUrl } from "@/lib/api";

function getBannerHref(linkUrl) {
  if (!linkUrl) return "/products";
  if (linkUrl.startsWith("http://") || linkUrl.startsWith("https://")) {
    try {
      const url = new URL(linkUrl);
      return `${url.pathname}${url.search}${url.hash}` || "/products";
    } catch {
      return "/products";
    }
  }

  return linkUrl.startsWith("/") ? linkUrl : `/${linkUrl}`;
}

export function HeroBanner() {
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadBanners() {
      try {
        const data = await fetchPublicBanners();
        if (isMounted) {
          setBanners(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Failed to fetch banners:", error);
          setBanners([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadBanners();

    return () => {
      isMounted = false;
    };
  }, []);

  const hasBanners = banners.length > 0;
  const currentIndex = hasBanners ? current % banners.length : 0;

  useEffect(() => {
    if (!hasBanners) return;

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
  const prev = () => setCurrent((index) => (index - 1 + banners.length) % banners.length);
  const next = () => setCurrent((index) => (index + 1) % banners.length);
  const bannerHref = getBannerHref(slide.link_url);

  return (
    <section className="relative h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden">
      <Image
        src={getImageUrl(slide.image_url)}
        alt={slide.title || "Banner"}
        fill
        className="object-cover transition-all duration-700"
        priority
        unoptimized
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#1e1208]/78 via-[#1e1208]/45 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(255,255,255,0.12),transparent_28%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl text-white">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
              Sơn Xuân Đào
            </span>
            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-tight md:text-5xl lg:text-[58px]">
              {slide.title || "Sơn trang trí cho không gian sống"}
            </h1>
            {slide.description && (
              <p className="mt-5 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
                {slide.description}
              </p>
            )}

            <div className="mt-8">
              <Link
                href={bannerHref}
                className="inline-flex items-center justify-center rounded-2xl bg-[#b06a2b] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(176,106,43,0.28)] transition hover:bg-[#965822] hover:shadow-[0_18px_34px_rgba(176,106,43,0.34)]"
              >
                Khám phá ngay
              </Link>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/20 p-2 text-white backdrop-blur-sm transition hover:bg-black/35 sm:left-4 sm:p-3"
        aria-label="Banner trước"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <button
        onClick={next}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/20 p-2 text-white backdrop-blur-sm transition hover:bg-black/35 sm:right-4 sm:p-3"
        aria-label="Banner tiếp theo"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-6">
        {banners.map((banner, index) => (
          <button
            key={banner.id || banner.image_url || index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === currentIndex ? "w-10 bg-white" : "w-2.5 bg-white/45 hover:bg-white/70"
            }`}
            aria-label={`Chuyen den banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

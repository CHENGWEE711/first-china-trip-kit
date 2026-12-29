"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { HomeCitySlide } from "@/data/images";
import { TrackedLink } from "@/components/TrackedLink";

type Slide = HomeCitySlide & {
  credit: {
    photographer: string;
    platform: string;
    sourcePage: string;
    license: string;
    licenseUrl: string;
  };
};

const ROTATION_MS = 6000;
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const subscribeVisibility = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};
const controlClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function CityPhotoCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const visible = useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true);
  const playing = playChoice ?? !reducedMotion;
  const rotating = playing && !hovered && !focused && visible;
  const slide = slides[index];

  useEffect(() => {
    if (!rotating || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [rotating, slides.length]);

  function select(next: number) {
    setIndex((next + slides.length) % slides.length);
    setPlayChoice(false);
  }

  return (
    <section
      role="region"
      aria-label="Explore China's cities"
      aria-roledescription="carousel"
      data-testid="home-city-carousel"
      className="min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative aspect-[5/3] overflow-hidden rounded-[24px] bg-[#203d35] sm:rounded-[30px]">
        <div role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} aria-live={rotating ? "off" : "polite"} className="absolute inset-0">
          <TrackedLink
            href={`/city-kits/${slide.slug}`}
            eventName="homepage_city_carousel_clicked"
            eventParams={{ city: slide.slug, item_name: slide.name, section: "homepage_hero" }}
            className="group absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
          >
            <Image
              key={slide.image.src}
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={index === 0}
              loading="eager"
              sizes="(min-width: 1440px) 750px, (min-width: 1024px) 55vw, 100vw"
              style={{ objectPosition: slide.image.position }}
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-6">
              <div className="min-w-0">
                <p className="text-xs font-medium leading-tight text-white/90 sm:text-sm">{slide.landmark}</p>
                <p className="mt-1 text-[clamp(1.75rem,3vw,2.8rem)] font-semibold leading-none tracking-tight">{slide.name}</p>
              </div>
              <span className="flex shrink-0 items-center gap-2 rounded-full border border-white/70 bg-black/20 p-2.5 text-sm font-semibold transition-colors group-hover:bg-white group-hover:text-ink sm:px-3.5">
                <span className="hidden sm:inline">City guide</span>
                <span className="sr-only sm:hidden">City guide</span>
                <ArrowRight aria-hidden="true" size={19} />
              </span>
            </div>
          </TrackedLink>
        </div>
        <div className="absolute right-3 top-3 flex gap-2 sm:right-4 sm:top-4">
          <button type="button" className={controlClass} onClick={() => select(index - 1)} aria-label="Previous city"><ChevronLeft aria-hidden="true" size={22} /></button>
          <button type="button" className={controlClass} onClick={() => select(index + 1)} aria-label="Next city"><ChevronRight aria-hidden="true" size={22} /></button>
        </div>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="flex flex-1 items-center gap-0.5" aria-label="Choose a city">
          {slides.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={itemIndex === index}
              onClick={() => select(itemIndex)}
              className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade"
            >
              <span aria-hidden="true" className={`h-1.5 w-full max-w-12 rounded-full transition-colors ${itemIndex === index ? "bg-jade" : "bg-jade/20 hover:bg-jade/45"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={playing ? "Pause city slideshow" : "Play city slideshow"}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-jade hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade"
          onClick={() => setPlayChoice(!playing)}
        >
          {playing ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-ink/65">
        Photo by <a href={slide.credit.sourcePage} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/40 underline-offset-2 hover:text-jade">{slide.credit.photographer} / {slide.credit.platform}</a>
        {" · "}
        <a href={slide.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/40 underline-offset-2 hover:text-jade">{slide.credit.license}</a>
      </p>
    </section>
  );
}

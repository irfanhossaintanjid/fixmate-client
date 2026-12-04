"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type TouchEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CircleDollarSign,
  Play,
  Search,
  ShieldCheck,
} from "lucide-react";
import laptopRepairImage from "@/app/assets/hero-img/screen-1.png";
import smartphoneRepairImage from "@/app/assets/hero-img/screen-4.png";
import tvRepairImage from "@/app/assets/hero-img/screen-2.png";
import washingMachineRepairImage from "@/app/assets/hero-img/screen-3.png";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const slides = [
  {
    category: "Laptop & PC",
    image: laptopRepairImage,
    imageAlt: "Technician repairing a laptop at an electronics service bench",
    title: (
      <>
        Laptop Problems? <span className="text-accent">Get Back to Work</span> Without Worry.
      </>
    ),
    description:
      "Get reliable laptop and computer repair services from experienced technicians. From hardware issues to performance problems, FixMate helps you get back on track.",
    cta: "Explore Laptop Repairs",
  },
  {
    category: "TV",
    image: tvRepairImage,
    imageAlt: "Technician diagnosing a television in a repair workshop",
    title: (
      <>
        TV Not Working? <span className="text-accent">Let the Experts Fix It.</span>
      </>
    ),
    description:
      "Get professional TV repair and troubleshooting services. Find trusted technicians to diagnose and fix your TV problems.",
    cta: "Explore TV Repairs",
  },
  {
    category: "Washing Machine",
    image: washingMachineRepairImage,
    imageAlt: "Technician inspecting an open washing machine during a repair",
    title: (
      <>
        Washing Machine Trouble? <span className="text-accent">We&apos;ve Got You Covered.</span>
      </>
    ),
    description:
      "Having trouble with your washing machine? Find skilled technicians for reliable home appliance repair services.",
    cta: "Explore Appliance Repairs",
  },
  {
    category: "Smartphone",
    image: smartphoneRepairImage,
    imageAlt: "Technician repairing a smartphone circuit board with precision tools",
    title: (
      <>
        Smartphone Damaged? <span className="text-accent">Get It Fixed by Experts.</span>
      </>
    ),
    description:
      "From cracked screens to charging and performance issues, find skilled technicians for reliable smartphone repair services.",
    cta: "Explore Smartphone Repairs",
  },
] as const;

const slideCount = slides.length;

function wrapSlide(index: number) {
  return (index + slideCount) % slideCount;
}

export function HeroSection({ howItWorksHref = "/how-it-works#how-it-works" }: { howItWorksHref?: string }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeSlide = slides[activeIndex];
  const isPaused = isHovered || hasFocus || isTouching || prefersReducedMotion;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => wrapSlide(currentIndex + 1));
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function showSlide(index: number) {
    setActiveIndex(wrapSlide(index));
  }

  function goToPreviousSlide() {
    setActiveIndex((currentIndex) => wrapSlide(currentIndex - 1));
  }

  function goToNextSlide() {
    setActiveIndex((currentIndex) => wrapSlide(currentIndex + 1));
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = searchTerm.trim();
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    router.push(query.size ? `/services?${query.toString()}` : "/services");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable='true']")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPreviousSlide();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNextSlide();
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    setIsTouching(true);
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    setIsTouching(false);

    if (!start || !touch) return;
    const distance = touch.clientX - start.x;
    const verticalDistance = touch.clientY - start.y;
    if (Math.abs(distance) < 45 || Math.abs(distance) < Math.abs(verticalDistance)) return;
    if (distance > 0) goToPreviousSlide();
    else goToNextSlide();
  }

  function handleTouchCancel() {
    touchStart.current = null;
    setIsTouching(false);
  }

  const ctaQuery = new URLSearchParams({ category: activeSlide.category }).toString();

  return (
    <section
      className="relative isolate overflow-hidden bg-background"
      onKeyDown={handleKeyDown}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_17%_30%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_55%)]"
      />
      <div className="mx-auto grid min-h-[590px] max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[650px] lg:grid-cols-[1.12fr_.88fr] lg:gap-12 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-2 text-xs font-medium text-primary shadow-sm shadow-primary/5 sm:mb-7">
            Trusted Repair Service Platform
          </div>

          <h1 className="max-w-[700px] text-[2.55rem] font-bold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-5xl sm:leading-[1.08] lg:text-[3.55rem]">
            {activeSlide.title}
          </h1>

          <p className="mt-5 max-w-[590px] text-base leading-7 text-muted-foreground sm:mt-6 sm:text-[1.05rem] sm:leading-8">
            {activeSlide.description}
          </p>

          <Link
            href={`/services?${ctaQuery}`}
            className={buttonVariants({
              variant: "outline",
              className: "mt-5 h-11 gap-2 rounded-xl border-primary/20 bg-card px-4 font-semibold text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            })}
          >
            {activeSlide.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <form
            onSubmit={handleSearch}
            role="search"
            className="mt-5 flex max-w-[650px] flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-lg shadow-[#211A4D]/[0.07] sm:mt-6 sm:flex-row sm:items-center sm:rounded-[1.1rem]"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 px-3 sm:pl-3">
              <Search className="size-[18px] shrink-0 text-primary" aria-hidden="true" />
              <span className="sr-only">Search for a repair service</span>
              <Input
                type="search"
                name="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search for a repair service"
                placeholder="Search for a repair service..."
                className="h-11 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </label>
            <Button
              type="submit"
              className="h-11 w-full gap-2 rounded-xl bg-primary px-5 text-primary-foreground shadow-sm transition-colors hover:bg-[#4338A8] sm:w-auto sm:px-5"
            >
              Search Services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6">
            {howItWorksHref ? (
              <Link
                href={howItWorksHref}
                className={buttonVariants({
                  variant: "ghost",
                  className:
                    "h-9 gap-2 rounded-full px-2 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary",
                })}
              >
                <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                </span>
                How FixMate Works
              </Link>
            ) : (
              <span className="inline-flex h-9 items-center gap-2 px-2 text-sm font-medium text-foreground">
                <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                </span>
                How FixMate Works
              </span>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground sm:gap-x-5">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Verified Technicians
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CircleDollarSign className="size-4 text-primary" aria-hidden="true" />
                Transparent Pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-orange-500" aria-hidden="true" />
                Pay After Service
              </span>
            </div>
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Repair service highlights"
          tabIndex={0}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
          onFocus={() => setHasFocus(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
          }}
          className="relative mx-auto w-full max-w-[540px] touch-pan-y rounded-[1.55rem] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:rounded-[1.8rem]"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-primary/[0.07] blur-2xl" aria-hidden="true" />
          <div className="relative aspect-[4/4.25] overflow-hidden rounded-[1.55rem] border-[7px] border-card bg-secondary shadow-[0_24px_65px_-28px_rgba(33,26,77,0.35)] sm:aspect-[1/1.03] sm:rounded-[1.8rem] sm:border-[9px]">
            {slides.map((slide, index) => (
              <Image
                key={slide.category}
                src={slide.image}
                alt={slide.imageAlt}
                fill
                loading={index === activeIndex ? "eager" : "lazy"}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${index === activeIndex ? "z-10 opacity-100" : "z-0 opacity-0"}`}
                aria-hidden={index !== activeIndex}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#18112B]/65 to-transparent" aria-hidden="true" />

            <button
              type="button"
              onClick={goToPreviousSlide}
              aria-label="Show previous repair slide"
              className="absolute left-3 top-1/2 z-30 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/90 text-[#312E81] shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNextSlide}
              aria-label="Show next repair slide"
              className="absolute right-3 top-1/2 z-30 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/90 text-[#312E81] shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>

            <div className="absolute bottom-4 left-0 right-0 z-30 flex items-center justify-center gap-2" role="group" aria-label="Choose repair slide">
              {slides.map((slide, index) => (
                <button
                  key={slide.category}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={`Show slide ${index + 1}: ${slide.category} repair`}
                  aria-pressed={activeIndex === index}
                  className={`min-h-11 min-w-11 rounded-full p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}
                >
                  <span className={`mx-auto block h-2.5 rounded-full bg-white transition-all duration-300 motion-reduce:transition-none ${activeIndex === index ? "w-7 opacity-100" : "w-2.5 opacity-70 hover:opacity-100"}`} />
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live={isPaused ? "polite" : "off"} aria-atomic="true">
            Slide {activeIndex + 1} of {slideCount}: {activeSlide.category} repair
          </p>
        </div>
      </div>
    </section>
  );
}

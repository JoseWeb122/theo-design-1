import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* smooth scrolling (disabled for reduced-motion users)                */
/* ------------------------------------------------------------------ */
export function useSmoothScroll() {
  useLayoutEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.7,
    });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
  }, []);
}

export function scrollToTop() {
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo({ top: 0, behavior: "auto" });
  ScrollTrigger.refresh();
}

export function scrollToEl(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -90 });
  else
    window.scrollTo({
      top: (el as HTMLElement).offsetTop - 90,
      behavior: reduced() ? "auto" : "smooth",
    });
}

/* ------------------------------------------------------------------ */
/* reveal primitives — every one resolves to the natural state when    */
/* motion is reduced, so content is never hidden                       */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  y = 26,
  delay = 0,
  duration = 1.05,
  stagger,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  stagger?: number;
  as?: "div" | "span" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      const kids = stagger
        ? Array.from(el.children)
        : [el];
      gsap.from(kids, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
        stagger: stagger ?? 0,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [y, delay, duration, stagger]);
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}

/** masked line-by-line rise — the signature headline entrance */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.11,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-line]"), {
        yPercent: 118,
        duration: 1.25,
        delay,
        ease: "power4.out",
        stagger,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, stagger, lines.join("|")]);
  return (
    <div ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line className={`block ${lineClassName ?? ""}`}>
            {l}
          </span>
        </span>
      ))}
    </div>
  );
}

/** image plate that wipes open as it enters the viewport */
export function PlateReveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.35,
        delay,
        ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
      const img = el.querySelector("img");
      if (img) {
        gsap.from(img, {
          scale: 1.16,
          duration: 1.7,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, [delay]);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/** subtle parallax on a full-bleed image block */
export function Parallax({
  children,
  className,
  amount = 5,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [amount]);
  return (
    <div ref={ref} className={`absolute -inset-y-[7%] inset-x-0 ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** horizontal rail driven by vertical scroll (desktop) */
export function useHorizontalRail(ref: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    if (window.innerWidth < 900) return;
    const ctx = gsap.context(() => {
      const distance = () =>
        Math.max(0, el.scrollWidth - el.parentElement!.clientWidth);
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement!,
          start: "top top",
          end: () => `+=${distance() + 400}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, el);
    return () => ctx.revert();
  }, [ref]);
}

export function useGsap(
  fn: (scope: HTMLElement) => void,
  deps: unknown[] = []
) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return;
    const ctx = gsap.context(() => fn(el), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

export { gsap, ScrollTrigger, Lenis, useEffect };

import type { ReactNode } from "react";
import { Img } from "./ui";
import { MaskLines, Parallax } from "../lib/motion";
import { cn } from "../utils/cn";

/**
 * Asymmetric editorial section: a persistent folio rail on the left
 * carries the plate number and rotated section title, and the content
 * sits on an offset measure — the layout decision that breaks the
 * default centred column.
 */
export function RailSection({
  folio,
  title,
  children,
  className,
  id,
  tone = "oat",
}: {
  folio: string;
  title: string;
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "oat" | "ivory";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        tone === "ivory" && "bg-ivory",
        className
      )}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-5 lg:gap-8">
          <div className="hidden lg:col-span-1 lg:block">
            <div className="sticky top-32 flex flex-col items-center gap-4 pt-2">
              <span className="eyebrow tabular text-forest">{folio}</span>
              <span className="h-14 w-px bg-line" />
              <span
                className="eyebrow whitespace-nowrap text-taupe"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {title}
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-11">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Full-bleed editorial page banner */
export function PageHero({
  folio,
  kicker,
  title,
  lead,
  image,
  fallback,
  position = "object-center",
}: {
  folio: string;
  kicker: string;
  title: string[];
  lead?: string;
  image: string;
  fallback?: string;
  position?: string;
}) {
  return (
    <section className="relative flex h-[54vh] min-h-[360px] flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Parallax amount={5}>
          <Img
            src={image}
            fallback={fallback}
            alt={title.join(" ")}
            loading="eager"
            className={`h-full w-full object-cover ${position}`}
          />
        </Parallax>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#292C27]/88 via-[#292C27]/30 to-[#292C27]/10" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 sm:px-8">
        <span className="eyebrow flex items-center gap-3 text-oat/80">
          <span className="tabular">{folio}</span>
          <span className="h-px w-10 bg-oat/40" />
          <span>{kicker}</span>
        </span>
        <MaskLines
          lines={title}
          delay={0.12}
          className="display mt-4 max-w-[16ch] text-oat text-[clamp(2.4rem,7vw,5.6rem)]"
        />
        {lead && (
          <p className="mt-5 max-w-[58ch] text-[15.5px] leading-relaxed text-oat/85">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}

/** Small-caps section marker used at the top of a block */
export function SectionMark({
  n,
  label,
  className,
}: {
  n: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="eyebrow tabular text-forest">{n}</span>
      <span className="h-px w-10 bg-line" />
      <span className="eyebrow text-taupe">{label}</span>
    </div>
  );
}

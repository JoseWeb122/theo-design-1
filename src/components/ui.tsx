import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/* THEO wordmark — hand-set hairline monoline letterforms              */
/* ------------------------------------------------------------------ */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 236 58"
      role="img"
      aria-label="THEO Equestrian"
      className={cn("w-[136px] md:w-[168px]", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="square"
    >
      {/* T */}
      <path d="M4 11 H60" />
      <path d="M32 11 V47" />
      {/* H */}
      <path d="M76 11 V47" />
      <path d="M126 11 V47" />
      <path d="M76 29 H126" />
      {/* E */}
      <path d="M144 11 V47" />
      <path d="M144 11 H194" />
      <path d="M144 29 H186" />
      <path d="M144 47 H194" />
      {/* O */}
      <ellipse cx="216" cy="29" rx="17" ry="18" />
      {/* serif feet, drawn as hairline ticks */}
      <path d="M24 47 H40" strokeWidth={4.4} />
      <path d="M68 47 H84 M118 47 H134" strokeWidth={4.4} />
    </svg>
  );
}

export function WordmarkLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col items-center gap-1.5", className)}>
      <Wordmark />
      <span className="eyebrow text-[9px] tracking-[0.42em] opacity-70">
        Equestrian
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* image with graceful fallback                                        */
/* ------------------------------------------------------------------ */
export function Img({
  src,
  fallback,
  alt,
  className,
  style,
  loading = "lazy",
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: "lazy" | "eager";
}) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  return (
    <img
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      style={style}
      className={className}
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback);
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* buttons                                                             */
/* ------------------------------------------------------------------ */
type BtnProps = {
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "ghost";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const base =
  "eyebrow inline-flex items-center justify-center gap-3 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] disabled:opacity-40 disabled:pointer-events-none select-none";

const variants = {
  solid:
    "bg-forest text-oat hover:bg-ink px-7 py-4 border border-forest hover:border-ink",
  outline:
    "border border-forest/40 text-forest hover:bg-forest hover:text-oat hover:border-forest px-7 py-4",
  light:
    "border border-oat/60 text-oat hover:bg-oat hover:text-ink px-7 py-4 backdrop-blur-[2px]",
  ghost: "text-forest px-0 py-2 border-b border-forest/40 hover:border-forest",
};

export function Btn({
  children,
  variant = "solid",
  size = "md",
  className,
  type = "button",
  disabled,
  onClick,
}: BtnProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(base, variants[variant], size === "lg" && "px-9 py-5", className)}
    >
      {children}
    </button>
  );
}

export function ArrowLink({
  to,
  children,
  className,
  onClick,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "eyebrow group inline-flex items-center gap-2.5 text-forest",
        className
      )}
    >
      <span className="ul-link">{children}</span>
      <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* editorial furniture                                                 */
/* ------------------------------------------------------------------ */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow text-taupe", className)}>{children}</p>;
}

export function Folio({
  n,
  title,
  className,
}: {
  n: string;
  title: string;
  className?: string;
}) {
  return (
    <span className={cn("eyebrow flex items-center gap-3 text-forest", className)}>
      <span className="tabular">{n}</span>
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{title}</span>
    </span>
  );
}

export function Rule({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-line", className)} />;
}

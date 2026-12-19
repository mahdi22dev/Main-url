import { useId } from "react";
import { BRAND } from "../config";
import { TABBY_WORDMARK_PATH, TAMARA_WORDMARK_PATH } from "./logoPaths";

const LOGO = {
  mark: "/brand/logo-mark-transparent.png",
  markLight: "/brand/logo-mark-light.png",
  lockup: "/brand/logo-lockup-transparent.png",
  lockupLight: "/brand/logo-lockup-light.png",
  full: "/brand/logo-full-transparent.png",
  fullLight: "/brand/logo-full-light.png",
};

type MarkProps = { className?: string; tone?: "dark" | "light" };

export function BrandMark({ className = "h-12 w-12", tone = "dark" }: MarkProps) {
  return (
    <img
      src={tone === "light" ? LOGO.markLight : LOGO.mark}
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  );
}

/* ---------- الشعار الكامل: العلامة + دره فلاورد + DORH FLOWARD ---------- */
export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <img
      src={LOGO.full}
      alt={`${BRAND.ar} — ${BRAND.en}`}
      className={`mx-auto h-auto w-full max-w-[340px] ${className}`}
    />
  );
}

/* ---------- ترويسة الشعار: أعلى يمين الصفحة، شفاف بدون خلفية ---------- */
export function BrandHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex justify-start px-4 pt-[max(0.9rem,env(safe-area-inset-top))]">
      <a
        href="#top"
        aria-label={BRAND.ar}
        className="logo-glow flex items-center transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <img src={LOGO.lockupLight} alt={BRAND.ar} className="h-16 w-auto object-contain sm:h-20" />
      </a>
    </header>
  );
}

/* ---------- شعار تابي الرسمي (شريط نعناعي) ---------- */
export function TabbyLogo({ className = "h-10 w-auto" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 84" className={className} role="img" aria-label="تابي">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#3FE6A5" />
          <stop offset="0.55" stopColor="#6DEFC0" />
          <stop offset="1" stopColor="#8FF5D8" />
        </linearGradient>
      </defs>
      <rect width="200" height="84" rx="22" fill={`url(#${id})`} />
      <g transform="translate(19 20) scale(0.4835)">
        <path d={TABBY_WORDMARK_PATH} fill="#1F2D3D" />
      </g>
    </svg>
  );
}

/* ---------- شعار تمارا الرسمي (شريط متدرج) ---------- */
export function TamaraLogo({ className = "h-[42px] w-auto" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 90" className={className} role="img" aria-label="تمارا">
      <defs>
        <linearGradient id={id} x1="0" y1="0.15" x2="1" y2="0.85">
          <stop offset="0" stopColor="#B3E5F5" />
          <stop offset="0.2" stopColor="#C9F2D9" />
          <stop offset="0.42" stopColor="#FDF3B5" />
          <stop offset="0.64" stopColor="#FFB9C8" />
          <stop offset="0.82" stopColor="#F59AC4" />
          <stop offset="1" stopColor="#C08CF0" />
        </linearGradient>
      </defs>
      <rect width="200" height="90" rx="14" fill={`url(#${id})`} />
      <g transform="translate(36.5 26) scale(1.3103)">
        <path d={TAMARA_WORDMARK_PATH} fill="#16181D" />
      </g>
    </svg>
  );
}

/* ---------- الشعاران معاً ---------- */
export function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <div dir="ltr" className={`flex items-center justify-center gap-2.5 ${className}`} aria-label="تابي وتمارا">
      <TabbyLogo className="h-10 w-auto drop-shadow-[0_6px_14px_rgba(74,28,42,0.12)]" />
      <TamaraLogo className="h-[42px] w-auto drop-shadow-[0_6px_14px_rgba(74,28,42,0.12)]" />
    </div>
  );
}

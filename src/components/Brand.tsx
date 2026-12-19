import { useId } from "react";
import { BRAND } from "../config";
import { TABBY_WORDMARK_PATH, TAMARA_WORDMARK_PATH } from "./logoPaths";

/* ---------- علامة دره فلاورد: باقة ورد تنبثق من صندوق الهدية (رسم خطي) ---------- */
const MARK_PATHS = [
  // صندوق الهدية وغطاؤه المفتوح
  "M36 86 V100 Q36 108 44 108 H80 Q88 108 88 100 V70",
  "M50 108 L104 48 C105 45 109 43 111 46 C113 49 109 52 106 50",
  "M88 70 L101 54",
  // الساق
  "M56 92 C56 80 57 66 55 50",
  // الورقتان
  "M56 80 C47 84 35 80 29 70 C39 66 51 70 56 80 Z",
  "M56 80 C48 76 40 73 34 71",
  "M56 80 C58 72 62 66 68 62 C70 69 66 77 56 80 Z",
  "M56 80 C61 74 64 70 66 66",
  // البرعم وقلبه
  "M54 48 C45 40 41 26 46 10 C52 22 57 36 54 48 Z",
  "M46.5 36 C46.5 31 46 26 47.5 21 C50.5 25 51.5 31 51.5 36 Z",
  // الورقة الجانبية والخصلة المتعرجة
  "M48 44 C40 42 34 34 34 24 C42 28 47 36 48 44 Z",
  "M46 44 C38 47 28 44 24 38 C21 33 25 29 28 32 C30 34 28 37 26 36",
  // الوردة
  "M72 24 A3 3 0 0 1 72 30 A4.5 4.5 0 0 1 72 21 A6 6 0 0 1 72 33 A8 8 0 0 1 72 17",
  "M72 17 C81 16 87 24 83 33 C80 39 73 41 67 38",
  "M67 18 C61 22 60 31 64 36 C66 39 70 41 74 40",
  "M55 50 C60 47 66 44 70 41",
];
const MARK_FILLED_INDEX = 9;

export function BrandMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(0 5)"
      >
        {MARK_PATHS.map((d, i) => (
          <path key={i} d={d} fill={i === MARK_FILLED_INDEX ? "currentColor" : "none"} />
        ))}
      </g>
    </svg>
  );
}

/* ---------- الشعار الكامل: العلامة + دره فلاورد + DORA FLOWARD ---------- */
export function BrandLockup({ color = "text-[#141414]", className = "" }: { color?: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center text-center ${color} ${className}`}>
      <BrandMark className="h-28 w-28" />
      <span className="ink mt-1 text-[36px] leading-[1.35]">{BRAND.ar}</span>
      <span className="font-logo mt-1 text-[17px] leading-[1.4] tracking-[0.26em]">{BRAND.en}</span>
      <span className="font-logo mt-0.5 text-[12px] leading-[1.4] tracking-[0.2em]">{BRAND.tagline}</span>
    </div>
  );
}

/* ---------- ترويسة الشعار: أعلى يمين الصفحة، شفاف بدون خلفية ---------- */
export function BrandHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex justify-start px-4 pt-[max(0.9rem,env(safe-area-inset-top))]">
      <a
        href="#top"
        aria-label={BRAND.ar}
        className="logo-glow flex items-center gap-2.5 transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <BrandMark className="h-12 w-12 shrink-0 text-white" />
        <span className="flex flex-col items-start leading-none">
          <span className="ink text-[18px] leading-[1.5] text-white">{BRAND.ar}</span>
          <span className="font-logo text-[12px] tracking-[0.2em] text-[#F2CBD6]">{BRAND.en}</span>
        </span>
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

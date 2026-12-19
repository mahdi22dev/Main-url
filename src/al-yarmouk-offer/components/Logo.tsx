type MarkProps = { className?: string };

/** علامة دره فلاورد — رسم خطي للورد مع صندوق الهدايا */
export function LogoMark({ className = "h-12 w-12" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 200 210"
      role="img"
      aria-label="شعار دره فلاورد"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* بتلات الورد */}
      <ellipse cx="100" cy="48" rx="17" ry="27" />
      <ellipse
        cx="100"
        cy="48"
        rx="17"
        ry="27"
        transform="rotate(72 100 78)"
      />
      <ellipse
        cx="100"
        cy="48"
        rx="17"
        ry="27"
        transform="rotate(144 100 78)"
      />
      <ellipse
        cx="100"
        cy="48"
        rx="17"
        ry="27"
        transform="rotate(216 100 78)"
      />
      <ellipse
        cx="100"
        cy="48"
        rx="17"
        ry="27"
        transform="rotate(288 100 78)"
      />
      {/* قلب الوردة */}
      <circle cx="100" cy="78" r="9" />
      <path d="M100 69a9 9 0 0 1 9 9" strokeWidth={4} />

      {/* الساق */}
      <path d="M100 108c-1 20-4 44-8 74" />

      {/* الورقات */}
      <path d="M97 132C82 118 58 122 50 144c18 14 42 6 47-12Z" />
      <path d="M95 158c15-14 41-10 48 10-17 12-41 6-48-10Z" />

      {/* صندوق الهدية */}
      <path d="M114 142v36q0 16 16 16h42q16 0 16-16v-28" />
      <path d="M188 150c0-22-13-38-30-38-14 0-18 15-7 21" />
    </svg>
  );
}

type LogoProps = {
  /** light = لون فاتح للخلفيات الداكنة */
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
};

const sizes = {
  sm: { mark: "h-9 w-9", ar: "text-[15px]", en: "text-[9px]" },
  md: { mark: "h-12 w-12", ar: "text-[19px]", en: "text-[11px]" },
  lg: { mark: "h-20 w-20", ar: "text-[30px]", en: "text-[15px]" },
};

export default function Logo({
  tone = "dark",
  size = "md",
  showTagline = false,
  className = "",
}: LogoProps) {
  const s = sizes[size];
  const isDark = tone === "dark";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`shrink-0 ${s.mark} ${
          isDark ? "text-wine" : "text-white"
        } drop-shadow-sm`}
      >
        <LogoMark className="h-full w-full" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-extrabold tracking-tight ${
            s.ar
          } ${isDark ? "text-wine" : "text-white"}`}
        >
          دره فلاورد
        </span>
        <span
          className={`mt-1 font-display font-semibold uppercase ${
            s.en
          } ${isDark ? "text-rose-deep" : "text-gold-light"} tracking-[0.3em]`}
        >
          Dorh Floward
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[9px] tracking-[0.18em] ${
              isDark ? "text-mocha/70" : "text-white/60"
            }`}
          >
            FLOWER GIFT &amp; PACKAGING
          </span>
        )}
      </span>
    </div>
  );
}

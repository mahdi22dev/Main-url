/** شعارات الدفع: تابي وتمارا (نسخة أنيقة مناسبة للويب) */

export function TabbyMark({ className = "" }: { className?: string }) {
  return (
    <span
      dir="ltr"
      className={`inline-flex h-8 select-none items-center rounded-[10px] px-3 text-[15px] font-extrabold lowercase leading-none tracking-tight text-[#0E3B2E] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(100deg,#6FF0C2 0%,#A7F3D6 45%,#D6FBEA 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.75)",
      }}
    >
      tabby
    </span>
  );
}

export function TamaraMark({ className = "" }: { className?: string }) {
  return (
    <span
      dir="ltr"
      className={`inline-flex h-8 select-none items-center rounded-[10px] px-3 text-[15px] font-extrabold lowercase leading-none tracking-tight text-[#4A1E33] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(100deg,#FFC9DC 0%,#FFE3B8 35%,#FFD0E4 68%,#FFF0C9 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.75)",
      }}
    >
      tamara
    </span>
  );
}

export default function PayBadges({
  note = "قسّمها على 4 دفعات بدون فوائد",
  tone = "light",
}: {
  note?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <TamaraMark />
      <TabbyMark />
      <span
        className={`text-[13px] font-bold ${
          tone === "light" ? "text-mocha" : "text-white/75"
        }`}
      >
        {note}
      </span>
    </div>
  );
}

import WistiaPlayer from "@/al-yarmouk-offer/components/WistiaPlayer";
import { CallButton, WaButton } from "@/al-yarmouk-offer/components/Buttons";
import { SparkleIcon } from "@/al-yarmouk-offer/components/Icons";
import type { VideoItem } from "@/al-yarmouk-offer/data/landing";

export default function VideoCard({
  item,
  tone = "light",
}: {
  item: VideoItem;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <div
      className={`group flex flex-col gap-3 rounded-card p-3 transition-all duration-300 hover:-translate-y-1 sm:p-4 ${
        dark
          ? "border border-white/40 bg-white/20 backdrop-blur-md hover:border-white/70 hover:bg-white/28"
          : "card-pearl hover:shadow-rose-glow"
      }`}
    >
      {/* ترويسة البطاقة */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span
          className={`text-[15px] font-extrabold ${
            dark ? "text-white" : "text-wine"
          }`}
        >
          {item.label}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
            dark
              ? "bg-white text-rose-deep shadow-sm"
              : "badge-gold"
          }`}
        >
          <SparkleIcon className="h-3 w-3" />
          خصم اليرموك
        </span>
      </div>

      {/* الفيديو */}
      <div className="overflow-hidden rounded-[18px] ring-1 ring-white/40 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.4)]">
        <WistiaPlayer
          mediaId={item.mediaId}
          aspect={item.aspect ?? "0.5625"}
          preload="none"
        />
      </div>

      {/* الأزرار */}
      <div className="flex flex-col gap-2 pt-0.5">
        <WaButton size="sm" className="w-full py-3 text-[13.5px]">
          {item.waLabel}
        </WaButton>
        <CallButton size="sm" className="w-full py-3">
          اتصال مباشر: <span dir="ltr">0598477027</span>
        </CallButton>
      </div>
    </div>
  );
}

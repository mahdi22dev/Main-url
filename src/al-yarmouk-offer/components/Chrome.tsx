import { useEffect, useState } from "react";
import Logo from "@/al-yarmouk-offer/components/Logo";
import { CallButton, WaButton } from "@/al-yarmouk-offer/components/Buttons";
import { MapPinIcon } from "@/al-yarmouk-offer/components/Icons";
import { STORE_ADDRESS } from "@/al-yarmouk-offer/data/landing";
import { cn } from "@/al-yarmouk-offer/utils/cn";

/* ============ الشريط العلوي الثابت ============ */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* شريط الإعلان أعلى الصفحة */}
      <div className="relative z-40 bg-gradient-to-l from-rose via-blush-glow to-rose px-3 py-2 text-center text-[11.5px] font-extrabold text-wine sm:text-[13px]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>🚀 توصيل خلال 30 دقيقة داخل اليرموك وما حولها</span>
          <span className="hidden sm:inline text-wine/35">•</span>
          <span>💳 تابي وتمارا على 4 دفعات بدون فوائد</span>
          <span className="hidden sm:inline text-wine/35">•</span>
          <span>🎁 خصومات فورية لزوار المحل</span>
        </span>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-rose/20 bg-white/90 shadow-[0_10px_30px_-22px_rgba(139,58,92,0.45)] backdrop-blur-xl"
            : "border-transparent bg-white/75 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2.5 sm:px-5">
          {/* اليمين: الشعار */}
          <a
            href="#top"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.03]"
            aria-label="دره فلاورد — الصفحة الرئيسية"
          >
            <Logo size="sm" className="sm:hidden" />
            <Logo size="md" className="hidden sm:flex" />
          </a>

          {/* المنتصف: العنوان */}
          <div className="hidden items-center gap-2 text-center md:flex">
            <span className="h-8 w-px bg-rose/15" />
            <p className="text-[13.5px] font-bold leading-tight text-mocha">
              {STORE_ADDRESS}
            </p>
            <span className="h-8 w-px bg-rose/15" />
          </div>

          {/* اليسار: زر موقع المحل */}
          <a
            href="#store-map"
            className="group inline-flex items-center gap-2 rounded-full border border-rose/45 bg-blush px-3 py-2 text-[12.5px] font-extrabold text-wine shadow-[0_8px_20px_-14px_rgba(239,111,151,0.85)] transition-all duration-300 hover:border-rose hover:bg-blush-deep hover:shadow-rose-glow sm:px-4 sm:text-[13.5px]"
          >
            <MapPinIcon className="h-4 w-4 text-rose transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden sm:inline">موقع المحل</span>
            <span className="sm:hidden">الخريطة</span>
          </a>
        </div>
      </header>
    </>
  );
}

/* ============ الشريط الثابت السفلي — ظاهر دائماً لرفع معدل التحويل ============ */
export function StickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 px-3"
      style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-[20px] border border-rose/30 bg-white/92 p-2 shadow-[0_18px_45px_-18px_rgba(139,58,92,0.45)] backdrop-blur-xl">
        <WaButton
          size="sm"
          className="flex-1 py-3 text-[13.5px] animate-soft-pulse"
        >
          احصل على خصمك 🎁
        </WaButton>
        <CallButton size="sm" className="shrink-0 py-3">
          <span className="hidden sm:inline">اتصل بنا</span>
          <span className="sm:hidden">اتصال</span>
          <span dir="ltr" className="hidden md:inline font-display">
            0598477027
          </span>
        </CallButton>
      </div>
    </div>
  );
}

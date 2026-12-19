import WistiaPlayer from "@/al-yarmouk-offer/components/WistiaPlayer";
import { CallButton, WaButton } from "@/al-yarmouk-offer/components/Buttons";
import {
  CardIcon,
  ChevronDownIcon,
  ClockIcon,
  GiftIcon,
  SparkleIcon,
} from "@/al-yarmouk-offer/components/Icons";
import Reveal from "@/al-yarmouk-offer/components/Reveal";
import { FEATURES, HERO_VIDEO, PHONE_DISPLAY } from "@/al-yarmouk-offer/data/landing";

const iconMap = {
  rocket: ClockIcon,
  card: CardIcon,
  gift: GiftIcon,
} as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#a8456b]"
    >
      {/* خلفية احتياطية (تظهر قبل تحميل الفيديو) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 20% 15%, rgba(255,143,178,0.75) 0%, rgba(168,69,107,0) 70%), radial-gradient(55% 45% at 85% 80%, rgba(240,214,155,0.5) 0%, rgba(168,69,107,0) 70%)",
        }}
      />

      {/* فيديو الخلفية */}
      <div className="hero-media">
        <WistiaPlayer mediaId={HERO_VIDEO} background className="h-full" />
      </div>

      {/* طبقة التظليل الوردية */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(168,69,107,0.62) 0%, rgba(196,86,124,0.5) 45%, rgba(139,58,92,0.86) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.22),transparent_60%)]" />

      {/* المحتوى */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
        <Reveal className="flex flex-col items-center text-center">
          <span className="badge-gold animate-floaty inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-extrabold shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] sm:text-sm">
            <SparkleIcon className="h-3.5 w-3.5" />
            خصومات خاصة لجيراننا في اليرموك وما حولها 🎁
          </span>

          <h1 className="mt-5 max-w-3xl text-[27px] font-black leading-[1.45] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-4xl sm:leading-[1.4] lg:text-[46px]">
            ليش تدفع أكثر.. وأفخم فينش ورد في الرياض{" "}
            <span className="bg-gradient-to-l from-gold-light via-white to-blush bg-clip-text text-transparent">
              صار جنبك في اليرموك؟!
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-[14.5px] font-medium leading-relaxed text-white/85 sm:text-lg">
            في دره فلاورد نجمع لك بين الورد الفاخر والسعر اللي خارج المنافسة —
            شرّفنا بالمحل أو اطلبها الآن واستمتع بخصوماتنا الحصرية!
          </p>
        </Reveal>

        {/* شريط المزايا الفوري */}
        <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
          {FEATURES.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <Reveal key={f.title} delay={i * 110}>
                <div className="flex h-full items-start gap-3 rounded-[20px] border border-white/45 bg-white/25 p-3.5 shadow-[0_14px_34px_-24px_rgba(90,26,52,0.7)] backdrop-blur-md transition-all duration-300 hover:border-white/70 hover:bg-white/35 sm:p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose to-rose-deep text-white shadow-rose-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-extrabold text-white sm:text-[15px]">
                      {f.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] font-medium leading-snug text-white/90 sm:text-[13px]">
                      {f.text}
                    </span>
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* الأزرار اللامعة */}
        <Reveal delay={120} className="mt-8 sm:mt-10">
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WaButton size="lg" className="animate-soft-pulse">
              احصل على خصم اليرموك الآن (واتساب) 🎁
            </WaButton>
            <CallButton
              size="lg"
              className="border-rose bg-white text-wine shadow-[0_16px_38px_-20px_rgba(90,26,52,0.55)]"
            >
              اتصال مباشر: <span dir="ltr">{PHONE_DISPLAY}</span>
            </CallButton>
          </div>

          <p className="mt-4 text-center text-[12px] font-bold text-white/85 sm:text-[13px]">
            ورد طازج يومياً • تغليف فينش فاخر • استلام من المحل أو توصيل سريع
          </p>
        </Reveal>

        <div className="mt-9 flex justify-center">
          <a
            href="#custom"
            aria-label="تابع للأسفل"
            className="flex flex-col items-center gap-1 text-white/70 transition hover:text-white"
          >
            <span className="text-[11px] font-bold tracking-wide">
              تابع وشاهد الأفكار
            </span>
            <ChevronDownIcon className="h-5 w-5 animate-bounce-down" />
          </a>
        </div>
      </div>

      {/* فاصل موجي ناعم */}
      <svg
        className="absolute bottom-0 left-0 z-10 w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 100V48c180-34 360-50 540-34s360 60 540 46 240-30 360-46V100z"
          fill="#FFFDF9"
        />
        <path
          d="M0 100V72c200-26 420-30 640-12s420 26 800 4V100z"
          fill="#FFE4EB"
          opacity="0.65"
        />
      </svg>
    </section>
  );
}

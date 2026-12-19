import Reveal from "@/al-yarmouk-offer/components/Reveal";
import VideoCard from "@/al-yarmouk-offer/components/VideoCard";
import { CallButton, WaButton } from "@/al-yarmouk-offer/components/Buttons";
import { LogoMark } from "@/al-yarmouk-offer/components/Logo";
import PayBadges from "@/al-yarmouk-offer/components/PayBadges";
import {
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
  TikTokIcon,
} from "@/al-yarmouk-offer/components/Icons";

/** حسابات مواقع التواصل */
const SOCIALS = [
  { label: "انستقرام دره فلاورد", href: "https://www.instagram.com/doretflower1/", icon: InstagramIcon },
  { label: "تيك توك دره فلاورد", href: "https://www.tiktok.com/@doretflower", icon: TikTokIcon },
] as const;
import {
  CUSTOM_VIDEO,
  MAP_DIRECTIONS_URL,
  MAP_EMBED_SRC,
  PHONE_DISPLAY,
  STORE_ADDRESS,
  type SectionBlock,
} from "@/al-yarmouk-offer/data/landing";
import { cn } from "@/al-yarmouk-offer/utils/cn";

/* ================= ترويسة القسم ================= */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-extrabold sm:text-[13px]",
          dark
            ? "border border-white/45 bg-white/20 text-white shadow-[0_8px_24px_-16px_rgba(0,0,0,0.5)]"
            : "badge-gold",
        )}
      >
        <SparkleIcon className="h-3.5 w-3.5" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-4 text-[23px] font-black leading-[1.5] sm:text-3xl lg:text-[34px]",
          dark ? "text-white" : "text-wine",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-[14px] leading-relaxed sm:text-base",
            dark ? "text-white/90" : "text-mocha/90",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

/* ================= فاصل تشويقي ================= */
export function QuoteCard({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <Reveal className="sm:col-span-2 lg:col-span-3">
      <div
        className={cn(
          "relative overflow-hidden rounded-card px-5 py-6 text-center sm:px-10",
          dark
            ? "border border-white/35 bg-white/15"
            : "border border-rose/20 bg-gradient-to-l from-blush-glow/60 via-white to-blush-glow/60",
        )}
      >
        <span
          className={cn(
            "pointer-events-none absolute -top-6 right-4 font-display text-[80px] leading-none",
            dark ? "text-white/20" : "text-rose/15",
          )}
        >
          &rdquo;
        </span>
        <p
          className={cn(
            "mx-auto max-w-2xl text-[14.5px] font-bold leading-relaxed sm:text-[17px]",
            dark ? "text-white" : "text-wine",
          )}
        >
          {text}
        </p>
      </div>
    </Reveal>
  );
}

/* ================= بطاقة «ليش دره فلاورد» ================= */
export function AboutCard() {
  return (
    <Reveal className="mx-auto mt-10 max-w-3xl">
      <div className="card-pearl relative overflow-hidden rounded-card p-6 sm:p-8">
        <div className="halo -top-16 -left-10 h-44 w-44 bg-rose/15" />
        <div className="halo -bottom-20 right-0 h-48 w-48 bg-gold-light/25" />
        <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-right">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-blush to-blush-deep text-rose-deep ring-1 ring-rose/20">
            <LogoMark className="h-11 w-11" />
          </span>
          <div>
            <h3 className="text-[18px] font-black sm:text-xl">
              ليش دره فلاورد خارج المنافسة؟
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-mocha/90 sm:text-[15px]">
              لأننا في قلب اليرموك، وفّرنا عليك مشوار البحث والتكاليف الزائدة؛
              نقدم لك فينش فاخر وجودة ورد طازج يومياً مع خصومات حقيقية خاصة
              لزوار المحل وجيراننا!
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ================= قسم عام (فيديوهات + فواصل) ================= */
export function BlocksSection({ block }: { block: SectionBlock }) {
  const dark = !!block.dark;
  return (
    <section
      id={block.id}
      className={cn(
        "relative scroll-mt-28 overflow-hidden px-4 py-14 sm:px-6 sm:py-20",
        dark
          ? "bg-gradient-to-b from-[#a8456b] via-[#c1597f] to-[#8b3a5c]"
          : "bg-gradient-to-b from-pearl via-blush/70 to-pearl",
      )}
    >
      {dark ? (
        <>
          <div className="halo -top-24 right-0 h-72 w-72 bg-blush-glow/60" />
          <div className="halo bottom-0 left-0 h-72 w-72 bg-gold-light/40" />
        </>
      ) : (
        <>
          <div className="halo -top-20 left-0 h-64 w-64 bg-blush-deep" />
          <div className="halo -bottom-24 right-0 h-64 w-64 bg-gold-light/20" />
        </>
      )}

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={block.eyebrow}
          title={block.title}
          subtitle={block.subtitle}
          tone={dark ? "dark" : "light"}
        />

        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {block.items.map((item, i) =>
            item.kind === "quote" ? (
              <QuoteCard key={`q-${i}`} text={item.text} dark={dark} />
            ) : (
              <Reveal key={item.mediaId} delay={(i % 3) * 90}>
                <VideoCard item={item} tone={dark ? "dark" : "light"} />
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ================= القسم 1: صمّم باقتك ================= */
export function CustomDesignSection() {
  return (
    <section
      id="custom"
      className="relative scroll-mt-28 overflow-hidden px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="halo -top-24 left-1/2 h-72 w-72 -translate-x-1/2 bg-blush-deep" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="صمّم باقتك كما يحلو لك"
          title="اختَر وردك على مزاجك.. وننسّقها لك بفينش يبهرك!"
          subtitle="ألوانك المفضلة، تغليفك الخاص، وبسعرٍ يفرحك — شاهد كيف تتحول فكرتك لباقة تفتح النفس:"
        />

        <Reveal className="mx-auto mt-9 max-w-md sm:mt-12">
          <VideoCard item={CUSTOM_VIDEO} />
        </Reveal>

        <AboutCard />
      </div>
    </section>
  );
}

/* ================= القسم الختامي + الخريطة ================= */
export function FinalSection() {
  return (
    <section
      id="store-map"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-blush/80 to-pearl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="halo -top-20 right-1/4 h-64 w-64 bg-gold-light/30" />
      <div className="relative mx-auto max-w-6xl">
        <div className="card-pearl rounded-card border-2 border-gold-light/45 p-5 sm:p-8">
          <SectionHeading
            eyebrow="شرّفنا في دره فلاورد — اليرموك"
            title="قريبين منك في اليرموك.. وخصمك ينتظرك بالمحل!"
            subtitle="سواءً شرّفتنا بزيارة المحل على طريق الدمام في حي اليرموك لتختار وردك بيدك وتستفيد من أقوى خصومات الاستلام المباشر، أو طلبت توصيلنا السريع خلال 30 دقيقة إلى ساعة ونصف — في دره فلاورد نضمن لك الفينش الفاخر والسعر اللي يرضيك مع تابي وتمارا بدون فوائد."
          />

          <Reveal className="mt-6">
            <PayBadges />
          </Reveal>

          {/* الخريطة المدمجة */}
          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-[20px] ring-1 ring-rose/25 shadow-rose-glow">
              <iframe
                src={MAP_EMBED_SRC}
                title="موقع دره فلاورد على الخريطة — طريق الدمام، حي اليرموك، الرياض"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{ border: 0, width: "100%", height: 350, display: "block" }}
              />
            </div>
            <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="flex items-center gap-2 text-[13.5px] font-bold text-mocha">
                <MapPinIcon className="h-4 w-4 text-rose" />
                {STORE_ADDRESS}
              </p>
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold to-[#a9761b] px-5 py-2.5 text-[13.5px] font-extrabold text-white shadow-[0_12px_28px_-16px_rgba(138,98,24,0.9)] transition hover:-translate-y-0.5"
              >
                <MapPinIcon className="h-4 w-4" />
                افتح الاتجاهات في خرائط جوجل
              </a>
            </div>
          </Reveal>

          {/* الأزرار الختامية */}
          <Reveal className="mt-8">
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
              <WaButton size="lg" className="w-full sm:w-auto">
                تواصل واتساب واطلب خصم اليرموك الآن 🎁
              </WaButton>
              <CallButton size="lg" className="w-full sm:w-auto" showNumber>
                اتصل بنا مباشرة:
              </CallButton>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-[13px] font-bold text-mocha/80">
              <PhoneIcon className="h-4 w-4 text-rose" />
              نستقبلك يومياً في المحل — اتصل أو راسلنا واتساب لأي استفسار
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= التذييل ================= */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#c1597f] via-[#a8456b] to-[#8b3a5c] px-4 pb-28 pt-12 text-center sm:px-6 sm:pb-24">
      <div className="halo -top-24 left-1/3 h-64 w-64 bg-blush-glow/50" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5">
        <span className="text-white">
          <LogoMark className="h-16 w-16" tone="light" />
        </span>
        <div>
          <p className="text-xl font-black text-white">دره فلاورد</p>
          <p className="mt-1 font-display text-[12px] uppercase tracking-[0.35em] text-gold-light">
            Dorh Floward
          </p>
          <p className="mt-2 text-[11px] tracking-[0.2em] text-white/50">
            FLOWER GIFT &amp; PACKAGING
          </p>
        </div>

        <p className="text-[13.5px] font-medium text-white/70">{STORE_ADDRESS}</p>

        <a
          href="tel:0598477027"
          dir="ltr"
          className="font-display text-2xl font-bold tracking-[0.12em] text-white transition hover:text-gold-light"
        >
          {PHONE_DISPLAY}
        </a>

        {/* أيقونات مواقع التواصل */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-[12px] font-bold tracking-wide text-white/55">
            تابعنا على
          </span>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="group grid h-11 w-11 place-items-center rounded-2xl border border-white/35 bg-white/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/80 hover:bg-white/35 hover:shadow-rose-glow"
              >
                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>

        <PayBadges tone="dark" note="تابي وتمارا — 4 دفعات بدون فوائد" />

        <div className="mt-2 h-px w-full max-w-sm bg-white/12" />
        <p className="text-[11.5px] leading-relaxed text-white/45">
          عروض خاصة لجيراننا في اليرموك والأحياء الملاصقة — جميع الحقوق محفوظة ©
          دره فلاورد
        </p>
        <p className="text-[11.5px] font-bold text-gold-light/80">
          خصم اليرموك • طريق الدمام، حي اليرموك، الرياض
        </p>
      </div>
    </footer>
  );
}

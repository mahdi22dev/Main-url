import type { ReactNode } from "react";
import WistiaVideo from "./components/WistiaVideo";
import HeroVideo from "./components/HeroVideo";
import StickyBar from "./components/StickyBar";
import { CallButton, WhatsAppButton } from "./components/Buttons";
import { BrandHeader, BrandLockup, PaymentLogos } from "./components/Brand";
import {
  BOUQUETS,
  BRAND,
  CTA,
  CUSTOM_VIDEO,
  DELIVERY,
  EVENTS,
  HERO_VIDEO,
  MESSAGES,
  PHONE_TEL,
  VASES,
  WA_MESSAGE,
  waLink,
} from "./config";

/* ---------- أيقونات خطية ---------- */
function IconBase({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </IconBase>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <IconBase className={className}>
      <path d="M11 4l1.6 4.6L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.4z" />
      <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </IconBase>
  );
}

function RoseIcon({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <IconBase className={className}>
      <path d="M12 5.5c-3 0-4.6 2.4-4.6 4.9S8.8 15 12 15s4.6-2 4.6-4.6S15 5.5 12 5.5z" />
      <path d="M7.6 10.4c-2.4 1-3.8 3.4-3.3 5.8.5 2.4 2.9 3.8 4.8 3.3 1.9-.5 2.4-2.4 1.9-3.9" />
      <path d="M16.4 10.4c2.4 1 3.8 3.4 3.3 5.8-.5 2.4-2.9 3.8-4.8 3.3-1.9-.5-2.4-2.4-1.9-3.9" />
      <path d="M12 15v6" />
      <path d="M12 21c-1.8-1.3-3.7-1.8-5-1.4" />
      <path d="M12 21c1.8-1.3 3.7-1.8 5-1.4" />
    </IconBase>
  );
}

function PlayIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.3v13.4c0 .8.9 1.3 1.6.9l10.4-6.7c.7-.4.7-1.4 0-1.8L9.6 4.4c-.7-.4-1.6.1-1.6.9z" />
    </svg>
  );
}

/* ---------- عناصر بنائية ---------- */
function Divider({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`mx-auto mt-5 block h-px w-24 bg-gradient-to-l from-transparent ${
        light ? "via-[#E9B8C6]" : "via-rose-gold"
      } to-transparent`}
    />
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12.5px] tracking-wide ${
        light ? "border-[#E9B8C6]/40 bg-white/5 text-[#F2CBD6]" : "border-line bg-white/70 text-rose-deep"
      }`}
    >
      <span className={`h-1.5 w-1.5 rotate-45 ${light ? "bg-[#E9B8C6]" : "bg-rose-gold"}`} />
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <header className="text-center">
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`ink mt-5 text-[25px] leading-[1.65] ${light ? "text-ivory" : "text-plum"}`}>{title}</h2>
      <Divider light={light} />
      {children && (
        <p className={`mx-auto mt-6 max-w-md text-[15px] leading-[1.95] ${light ? "text-[#E8D5DA]" : "text-muted"}`}>
          {children}
        </p>
      )}
    </header>
  );
}

function Quote({ children }: { children: ReactNode }) {
  return (
    <figure className="relative mx-auto my-12 max-w-md rounded-[24px] border border-line bg-blush/80 px-7 py-7 text-center shadow-[0_10px_30px_rgba(74,28,42,0.05)]">
      <span className="ink absolute -top-4 right-1/2 translate-x-1/2 font-display text-[44px] leading-none text-rose-gold">
        “
      </span>
      <blockquote className="ink text-[16.5px] leading-[1.95] text-plum">{children}</blockquote>
    </figure>
  );
}

function SamplesNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 rounded-[20px] border border-line bg-blush/80 px-5 py-4 text-center text-[15px] leading-[1.85] text-plum">
      {children}
    </div>
  );
}

/** تلميح قبل الفيديوهات: اضغطي على الفيديو للمشاهدة */
function TapHint({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex items-center justify-center gap-2.5 rounded-full border border-rose-gold/25 bg-white/80 py-2 text-[14.5px] text-rose-deep">
      <span className="tap-pulse flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-gold text-white">
        <PlayIcon />
      </span>
      <span className="ink">{children}</span>
    </div>
  );
}

function VideoCard({
  id,
  aspect = "0.5625",
  title,
  cta,
  msg = WA_MESSAGE,
  dark = false,
}: {
  id: string;
  aspect?: string;
  title?: string;
  cta: string;
  msg?: string;
  dark?: boolean;
}) {
  return (
    <article className="mx-auto w-full max-w-[380px]">
      {title && (
        <h3 className={`ink mb-4 text-center text-[19px] leading-[1.6] ${dark ? "text-ivory" : "text-plum"}`}>{title}</h3>
      )}
      <div
        className={`overflow-hidden rounded-[24px] border ${
          dark
            ? "border-[#E9B8C6]/25 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
            : "border-line bg-ivory shadow-[0_18px_40px_rgba(74,28,42,0.12)]"
        }`}
      >
        <WistiaVideo id={id} aspect={aspect} />
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <WhatsAppButton href={waLink(msg)} label={cta}>
          {cta}
        </WhatsAppButton>
        <CallButton href={PHONE_TEL}>{CTA.call}</CallButton>
      </div>
    </article>
  );
}

const PILLARS = [
  { icon: <ClockIcon className="h-5.5 w-5.5" />, title: DELIVERY.lead, text: "كحدّ أقصى من لحظة طلبكِ.. وأنتِ في مكانكِ" },
  { icon: <RoseIcon className="h-5.5 w-5.5" />, title: "منسّقو ورود راقون", text: "مختصون لذوقكِ، يقرؤون خيالكِ ويترجمونه ورداً" },
  { icon: <SparkleIcon className="h-5.5 w-5.5" />, title: "تصميمٌ لكِ وحدكِ", text: "مهما سرح خيالكِ من جمال.. ننفّذه لكِ خصيصاً" },
];

/* ---------- الصفحة ---------- */
export default function App() {
  return (
    <main className="min-h-screen">
      {/* ===== القسم 1: الواجهة — التوصيل أولاً، ثم الهوك ===== */}
      <section id="top" className="relative isolate flex min-h-svh flex-col bg-[#3A1420]">
        <HeroVideo id={HERO_VIDEO} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(58, 20, 32, 0.45) 0%, rgba(58, 20, 32, 0.78) 100%)" }}
        />
        {/* تعتيم خفيف أعلى الصفحة ليقرأ الشعار الشفاف بوضوح فوق الفيديو */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{ background: "linear-gradient(180deg, rgba(58, 20, 32, 0.42) 0%, rgba(58, 20, 32, 0) 100%)" }}
        />
        <BrandHeader />

        <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-5 pb-10 pt-[calc(env(safe-area-inset-top)+5.25rem)] text-center text-white">
          {/* وعد التوصيل: أول ما يقرأه الزائر */}
          <div className="rise pearl-chip flex w-full items-center gap-3 rounded-2xl p-3 pe-5 text-right">
            <span className="tap-pulse flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-gold text-white">
              <ClockIcon className="h-6 w-6" />
            </span>
            <p className="text-[15px] leading-[1.65] text-plum">
              <span className="ink">{DELIVERY.lead}</span> {DELIVERY.rest}
            </p>
          </div>

          <span className="rise mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[12.5px] tracking-wide backdrop-blur-md">
            مجموعة الاقتناء الخاص <span className="text-[#F2CBD6]">•</span> شمال وشرق الرياض
          </span>

          <h1 className="hero-shadow rise ink mt-5 text-[30px] leading-[1.65] sm:text-[38px]" style={{ animationDelay: "0.1s" }}>
            الكل يُهدي ورداً.. لكن القليل من يُهدي{" "}
            <span className="relative inline-block text-[#F2CBD6]">“دهشةً”</span> تبقى في الذاكرة.
          </h1>

          <p className="hero-shadow rise mt-4 max-w-md text-[15.5px] leading-[1.95] text-white/90" style={{ animationDelay: "0.2s" }}>
            لأن هديتكِ تتحدث عن ذوقكِ الرفيع قبل أن يُقرأ اسمكِ على البطاقة.. نصنع لكِ تنسيقات ورد طبيعي فاخر بدقة
            استثنائية تليق بمن لا يرضينَ بالعادي.
          </p>

          <div className="glass-strip rise mt-5 w-full rounded-[22px] px-4 py-3 text-plum" style={{ animationDelay: "0.3s" }}>
            <PaymentLogos className="[&_svg]:h-9 [&_svg:nth-child(2)]:h-[38px]" />
            <p className="mt-2.5 text-[13.5px] leading-[1.7]">
              جودةٌ نادرة تستحق قيمتها.. مع راحة تقسيم طلبكِ على 4 دفعات عبر تابي وتمارا، وتوصيل مبرد مجاني.
            </p>
          </div>

          <div className="rise mt-5 flex w-full flex-col gap-3" style={{ animationDelay: "0.4s" }}>
            <WhatsAppButton href={waLink(MESSAGES.hero)}>{CTA.hero}</WhatsAppButton>
            <CallButton href={PHONE_TEL}>{CTA.callHero}</CallButton>
          </div>
        </div>
      </section>

      {/* ===== القسم 2: معرض الباقات ===== */}
      <section className="bg-ivory px-5 py-16">
        <div className="mx-auto max-w-xl">
          <SectionHead eyebrow="معرض الاقتناء" title="تحفٌ زهرية.. صُمّمت لتسرق الأنظار بصمت" />

          <p className="ink mx-auto mt-6 max-w-md text-center text-[16.5px] leading-[1.95] text-plum">
            أحببنا أن نُريكِ باقاتنا على الطبيعة.. بالفيديو لا بالصور؛ فالصورة قد تُجمِّل، أمّا ما ترينه الآن فهو ما سيصل
            إليكِ تماماً.
          </p>
          <p className="mx-auto mt-4 max-w-md text-center text-[15px] leading-[1.95] text-muted">
            خذي لحظةً هادئة، وتأمّلي تفاصيل كل باقة كما لو كانت بين يديكِ الآن.. أيّها تشبه ذوقكِ، وأيّها ستجعل من تُهدينها
            تسأل بشغف: “من أين هذا الجمال؟”
          </p>

          <SamplesNote>
            <span className="ink">هذه عيناتٌ فقط</span> مما لدينا.. لدينا أكثر من 1000 باقة مختلفة،{" "}
            <span className="text-rose-deep">كل ما تحلمين به.</span>
          </SamplesNote>
          <TapHint>اضغطي على الفيديو لتشاهدي الباقة</TapHint>

          <div className="mt-10 space-y-16">
            {BOUQUETS.slice(0, 2).map((b) => (
              <VideoCard key={b.id} id={b.id} title={b.title} cta={b.cta} />
            ))}
          </div>

          <Quote>تخيّلي ملامح الدهشة حين تصل هذه التفاصيل الراقية دون أن تتكلّفي عناء البحث.. وما زال القادم أجمل.</Quote>

          <div className="space-y-16">
            {BOUQUETS.slice(2, 4).map((b) => (
              <VideoCard key={b.id} id={b.id} title={b.title} cta={b.cta} />
            ))}
          </div>

          <Quote>لأن ذوقكِ يستحق أن يُرى على حقيقته.. كل وردةٍ هنا تُنتقى بالقطعة، وتُغادرنا فقط حين ترضي معايير الفخامة.</Quote>

          <div className="space-y-16">
            {BOUQUETS.slice(4).map((b) => (
              <VideoCard key={b.id} id={b.id} title={b.title} cta={b.cta} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== القسم 3: شكّلي باقتكِ ===== */}
      <section className="px-5 py-16" style={{ background: "linear-gradient(180deg, #F9E5EA 0%, #FDF6F7 100%)" }}>
        <div className="mx-auto max-w-xl">
          <SectionHead eyebrow="تصميمٌ خاص بكِ" title="هل في مخيّلتكِ باقةٌ لم تُصنع بعد؟ دعينا نُترجم إحساسكِ ورداً">
            أحياناً لا تكفي الباقات الجاهزة لتعبّر عمّا في قلبكِ.. أحياناً تبحثين عن درجة لونٍ تهمس بالحب، أو توليفةٍ نادرة لا
            يملكها أحدٌ سواكِ. أخبرينا فقط عن الشعور الذي تريدين إيصاله، واللون الذي يلامس قلبكِ؛ وسننتقي لكِ كل وردةٍ بشغف،
            ونشكّل لكِ باقةً استثنائية تحمل بصمتكِ وحدكِ.. وكأنها كُتبت باسمكِ.
          </SectionHead>

          <div className="mt-8">
            <TapHint>اضغطي على الفيديو لتشاهدي الباقة على الطبيعة</TapHint>
            <div className="mt-6">
              <VideoCard id={CUSTOM_VIDEO.id} cta={CTA.custom} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== القسم 4: فازات المناسبات ===== */}
      <section className="bg-ivory px-5 py-16">
        <div className="mx-auto max-w-xl">
          <SectionHead eyebrow="فازات المناسبات" title="فازات المناسبات والزيارات.. لأن حضوركِ لا يمرّ مرور الكرام">
            عندما تزورين مريضاً، أو تهنّئين بمولودٍ جديد، أو تحضرين استقبالاً راقياً؛ فإن هديتكِ تصبح عنواناً لاهتمامكِ
            ومكانتكِ في المجلس. تنسيقنا لفازتكِ لا يترك انطباعاً عابراً يُنسى بعد دقائق.. بل يصنع قطعة فنية فاخرة تزيّن المكان
            وتُبهج القلب فور وصولها دون أن تُثقل كاهل المستضيف بالبحث عن إناء. شاهدي فخامة التفاصيل الحقيقية واقتني ما
            يجمّلكِ أمام الجميع:
          </SectionHead>

          <SamplesNote>عيناتٌ من أعمالنا الحقيقية.. والمزيد يُصنع لكِ بذوقكِ</SamplesNote>
          <TapHint>اضغطي على الفيديو لتشاهدي الفازة على الطبيعة</TapHint>

          <div className="mt-10 space-y-16">
            {VASES.slice(0, 2).map((v) => (
              <VideoCard key={v.id} id={v.id} aspect={v.aspect} cta={v.cta} />
            ))}
          </div>

          <Quote>
            نوصلها لكِ مبردةً لباب المستشفى أو المجلس.. ومعاينةٌ بالفيديو تصلكِ على واتساب قبل تحرّك المندوب لتطمئنّي تماماً.
          </Quote>

          <div className="space-y-16">
            {VASES.slice(2).map((v) => (
              <VideoCard key={v.id} id={v.id} aspect={v.aspect} cta={v.cta} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== القسم 5: جناح التصميم الملكي (داكن) ===== */}
      <section className="relative overflow-hidden bg-[#4A1C2A] px-5 py-16 text-ivory">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#B84A69]/25 blur-3xl" />
        <div className="relative mx-auto max-w-xl">
          <SectionHead light eyebrow="تصميم حصري يُنفّذ لأجلكِ وحدكِ" title="صمّمي ما تراه عينكِ.. نحول خيالكِ إلى واقعٍ يُبهر الحضور بأكثر مما تتعلين">
            هل لديكِ استقبال مولودٍ ملكي، حفلةٌ خاصة، عيد ميلادٍ استثنائي، أو تزيين شقةٍ ومنزلٍ لمناسبةٍ غالية؟ توقفي عن
            القلق من التفاصيل.. أرينا الصورة التي تحلمين بها أو صفي لنا المشهد الذي تتخيّلينه، وسننفّذه لكِ بأكثر مما تتعلين
            وبذوقكِ الخاص حتى تشعري لحظة دخولكِ المكان أن كل زاويةٍ تنطق بالفخامة والترف. شاهدي كيف نصنع اللحظات التي يتحدث
            عنها الجميع:
          </SectionHead>

          <div className="mt-8">
            <TapHint>اضغطي على الفيديو لتشاهدي التجهيز على الطبيعة</TapHint>
            <div className="mt-10 space-y-16">
              {EVENTS.map((e) => (
                <VideoCard key={e.id} id={e.id} dark cta={e.cta} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== القسم 6: سرّ الفخامة (في نهاية الموقع) ===== */}
      <section className="bg-rose-bg px-5 py-16">
        <div className="mx-auto max-w-xl rounded-[28px] border border-rose-gold bg-ivory p-7 text-center shadow-[0_18px_45px_rgba(74,28,42,0.06)] sm:p-10">
          <div className="mx-auto mb-5 flex justify-center text-rose-gold">
            <RoseIcon />
          </div>
          <Eyebrow>سرّ الفخامة والارتياح</Eyebrow>
          <h2 className="ink mt-5 text-[24px] leading-[1.65] text-plum">لماذا تبدو باقاتنا مختلفةً من النظرة الأولى؟</h2>
          <Divider />
          <p className="mt-6 text-[15px] leading-[1.95] text-muted">
            الفرق الحقيقي ليس في الورد وحده.. بل في الدقة المتناهية والفينش المبهر الذي يجعلكِ تفتخرين بهديتكِ وتذهلين من
            أثرها في عيون من تحبين.
          </p>
          <p className="mt-4 text-[15px] leading-[1.95] text-muted">
            نحن لا ننافس على السعر الأرخص؛ لأن لكل تفصيلٍ متقنٍ قيمته التي تظهر فوراً في الحضور والهيبة.
          </p>
          <p className="mt-4 text-[15px] leading-[1.95] text-muted">
            ولهذا السبب تحديداً، نعتزّ بعرض جميع أعمالنا لكِ بالفيديو الحقيقي دون أي تعديلات أو فلاتر؛ لتطمئنّ نفسكِ تماماً،
            وترين بعينكِ نفس الجمال والفخامة التي ستصل لباب مناسبتكِ.
          </p>
        </div>
      </section>

      {/* ===== القسم 7: من نحن (في نهاية الموقع) ===== */}
      <section className="bg-ivory px-5 py-16">
        <div className="mx-auto max-w-xl">
          <BrandLockup />
          <SectionHead eyebrow="من نحن" title={`${BRAND.ar}.. أرقى محلات الورد في اليرموك`}>
            نحن {BRAND.ar}؛ الاسم الذي يعرفه أهل الذوق في حي اليرموك بالرياض، وعنوانُ من تبحث عن الورد الطبيعي الفاخر
            والذوق الرفيع. لدينا منسّقو ورود راقون مختصون لذوقكِ؛ يصغون لمخيالكِ، ومهما سرح خيالكِ من جمالٍ.. ننفّذه لكِ
            خصيصاً.
          </SectionHead>

          <ul className="mt-8 space-y-3">
            {PILLARS.map((p) => (
              <li key={p.title} className="flex items-start gap-3.5 rounded-2xl border border-line bg-rose-bg/70 p-4 text-right">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-rose-gold">
                  {p.icon}
                </span>
                <span className="min-w-0">
                  <span className="ink block text-[16px] leading-[1.6] text-plum">{p.title}</span>
                  <span className="block text-[14.5px] leading-[1.75] text-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <WhatsAppButton href={waLink(MESSAGES.about)}>{CTA.about}</WhatsAppButton>
            <CallButton href={PHONE_TEL}>{CTA.call}</CallButton>
          </div>
        </div>
      </section>

      {/* ===== القسم 8: الخاتمة ===== */}
      <section className="bg-rose-bg px-5 pb-32 pt-16">
        <div className="mx-auto max-w-xl rounded-[28px] border border-rose-gold bg-blush p-7 text-center shadow-[0_20px_50px_rgba(74,28,42,0.08)] sm:p-10">
          <div className="flex justify-center text-rose-gold">
            <RoseIcon className="h-12 w-12" />
          </div>
          <Eyebrow>القيمة والراحة</Eyebrow>
          <h2 className="ink mt-5 text-[24px] leading-[1.65] text-plum">لأن الفخامة الحقيقية تُقاس بالأثر.. لا بالرقم</h2>
          <Divider />
          <p className="mt-6 text-[15px] leading-[1.95] text-muted">
            نؤمن أن الهدية التي تعبّر عن ذوقكِ لا تقبل المساومة على الجودة؛ لذلك نختار لكِ أندر الورد الطبيعي وأرقى الخامات
            بفينشٍ متقن يستحق كل ريالٍ يُدفع فيه.
          </p>
          <p className="mt-4 text-[15px] leading-[1.95] text-muted">
            ولتكتمل راحتكِ وسلاسة تجربتكِ، نوفر لكِ توصيلاً مبرداً مجاناً {DELIVERY.lead}، مع معاينة حقيقية بالفيديو قبل
            التحرك، وخيارات دفع مرنة تتيح لكِ تقسيم قيمة اقتنائكِ بكل يسر على 4 دفعات بدون فوائد عبر تابي وتمارا.
          </p>

          <div className="mt-7 rounded-2xl border border-line bg-white/80 px-5 py-4">
            <PaymentLogos className="[&_svg]:h-12 [&_svg:nth-child(2)]:h-[50px]" />
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <WhatsAppButton href={waLink(MESSAGES.final)}>{CTA.final}</WhatsAppButton>
            <CallButton href={PHONE_TEL}>{CTA.callFinal}</CallButton>
          </div>
        </div>

        <footer className="mt-10 text-center text-[12.5px] tracking-wide text-muted">
          {BRAND.ar} • أرقى محلات الورد في اليرموك • شمال وشرق الرياض
        </footer>
      </section>

      <StickyBar />
    </main>
  );
}

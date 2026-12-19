import { useEffect, useState } from "react";
import { PHONE_TEL, waLink } from "../config";
import { PhoneIcon, WhatsAppButton } from "./Buttons";

/** عبارات راقية تتناوب في الشريط الثابت */
const LINES = [
  "باقة تليق بذوقكِ.. منسّقكِ بانتظاركِ",
  "توصيل خلال ساعة إلى ساعتين",
  "تقسيط على 4 دفعات بدون فوائد",
  "معاينة بالفيديو قبل وصولها إليكِ",
];

/**
 * شريط التواصل الثابت: يبقى ظاهراً في كل طول الصفحة
 * ويضم عبارة راقية تتناوب + زر واتساب + زر اتصال مباشر.
 */
export default function StickyBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % LINES.length), 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))]">
      <div className="dock-in pointer-events-auto w-full max-w-md">
        <div className="dock">
          <div className="dock-inner flex items-center gap-3 px-3 py-2">
            <p className="min-w-0 flex-1 text-[13px] leading-[1.55] text-plum" aria-live="off">
              <span key={index} className="dock-line ink block">
                {LINES[index]}
              </span>
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={PHONE_TEL}
                className="dock-call inline-flex h-11 items-center gap-1.5 rounded-full px-3.5 text-[14px]"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-rose-gold" />
                <span className="ink">اتصال</span>
              </a>
              <WhatsAppButton compact href={waLink()} className="h-11 px-4">
                واتساب
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

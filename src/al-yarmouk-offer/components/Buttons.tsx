import { TEL_HREF, WA_LINK } from "@/al-yarmouk-offer/data/landing";
import { PhoneIcon, WhatsAppIcon } from "@/al-yarmouk-offer/components/Icons";
import { cn } from "@/al-yarmouk-offer/utils/cn";

type WaProps = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const waSizes = {
  sm: "px-4 py-2.5 text-[13px] gap-2 rounded-xl",
  md: "px-6 py-3.5 text-[15px] gap-2.5 rounded-2xl",
  lg: "px-7 py-4 text-base sm:text-lg gap-3 rounded-2xl",
};

/**
 * زر واتساب لامع — يستخدم رسالة الواتساب الموحّدة تلقائياً
 * في كل أزرار الموقع (خصم اليرموك).
 */
export function WaButton({ children, className, size = "md" }: WaProps) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "btn-wa inline-flex items-center justify-center font-extrabold",
        waSizes[size],
        className,
      )}
    >
      <WhatsAppIcon className="relative z-10 h-[1.15em] w-[1.15em] shrink-0" />
      <span className="relative z-10 leading-tight">{children}</span>
    </a>
  );
}

type CallProps = {
  children?: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  showNumber?: boolean;
};

const callSizes = {
  sm: "px-4 py-2.5 text-[13px] gap-2 rounded-xl",
  md: "px-6 py-3.5 text-[15px] gap-2.5 rounded-2xl",
  lg: "px-7 py-4 text-base sm:text-lg gap-3 rounded-2xl",
};

/** زر الاتصال المباشر — بدون كود دولة: tel:0598477027 */
export function CallButton({
  children = "اتصال مباشر",
  className,
  size = "md",
  showNumber = false,
}: CallProps) {
  return (
    <a
      href={TEL_HREF}
      className={cn(
        "btn-call inline-flex items-center justify-center font-extrabold",
        callSizes[size],
        className,
      )}
    >
      <PhoneIcon className="h-[1.1em] w-[1.1em] shrink-0 text-rose" />
      <span className="leading-tight">{children}</span>
      {showNumber && (
        <span dir="ltr" className="font-display tracking-wide">
          0598477027
        </span>
      )}
    </a>
  );
}

import type { ReactNode } from "react";
import { CTA, PHONE_TEL } from "../config";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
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
      <path d="M3.2 20.8l1.4-4.2A8.8 8.8 0 1 1 8 19.6l-4.8 1.2z" />
      <path
        d="M9.2 8.6c0 3.1 2.7 6.1 5.8 6.3l1-1.3c.2-.3.6-.4.9-.2l1.7.9c.3.2.4.5.3.8-.3 1-1.3 1.7-2.4 1.5-3.6-.7-6.4-3.5-7.1-7.1-.2-1 .5-2 1.5-2.3.3-.1.6 0 .8.3l.9 1.6c.2.3.1.7-.2.9l-1.2 1z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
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
      <path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.2 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 8.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
  label?: string;
};

/** زر واتساب لامع مع لمعة متحركة كل 4 ثوانٍ */
export function WhatsAppButton({ href, children, className = "", compact = false, label }: ButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`glossy-wa inline-flex items-center justify-center gap-2.5 rounded-full text-white ${
        compact ? "px-4 py-2.5 text-[14px]" : "w-full px-6 py-4 text-[16.5px]"
      } ${className}`}
    >
      <WhatsAppIcon className={compact ? "h-4.5 w-4.5 shrink-0" : "h-6 w-6 shrink-0"} />
      <span className="ink relative z-10">{children}</span>
    </a>
  );
}

type CallProps = {
  href: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
};

/** زر اتصال زجاجي بإطار روز جولد */
export function CallButton({ href, children, className = "", compact = false }: CallProps) {
  return (
    <a
      href={href}
      className={`pearl-call inline-flex items-center justify-center gap-2 rounded-full text-plum ${
        compact ? "px-4 py-2.5 text-[14px]" : "w-full px-6 py-3.5 text-[15.5px]"
      } ${className}`}
    >
      <PhoneIcon className={compact ? "h-4 w-4 shrink-0 text-rose-gold" : "h-5 w-5 shrink-0 text-rose-gold"} />
      <span className="ink">{children}</span>
    </a>
  );
}

/** زرا الاتصال تحت كل فيديو: واتساب لامع + اتصال مباشر */
export function ActionPair({ waHref, waText }: { waHref: string; waText: string }) {
  return (
    <div className="mt-5 flex flex-col gap-3">
      <WhatsAppButton href={waHref} label={waText}>
        {waText}
      </WhatsAppButton>
      <CallButton href={PHONE_TEL}>{CTA.call}</CallButton>
    </div>
  );
}

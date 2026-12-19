const LOGO = {
  mark: "/brand/logo-mark-transparent.png",
  markLight: "/brand/logo-mark-light.png",
  lockup: "/brand/logo-lockup-transparent.png",
  lockupLight: "/brand/logo-lockup-light.png",
};

type MarkProps = { className?: string; tone?: "dark" | "light" };

/** علامة دره فلاورد — رسم خطي للورد مع صندوق الهدايا */
export function LogoMark({ className = "h-12 w-12", tone = "dark" }: MarkProps) {
  return (
    <img
      src={tone === "light" ? LOGO.markLight : LOGO.mark}
      alt="شعار دره فلاورد"
      className={`object-contain ${className}`}
    />
  );
}

type LogoProps = {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-12",
  md: "h-14",
  lg: "h-24",
};

export default function Logo({ tone = "dark", size = "md", className = "" }: LogoProps) {
  return (
    <img
      src={tone === "light" ? LOGO.lockupLight : LOGO.lockup}
      alt="دره فلاورد — Dorh Floward"
      className={`w-auto object-contain ${sizes[size]} ${className}`}
    />
  );
}

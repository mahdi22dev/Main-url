import { useLayoutEffect, useRef, useState } from "react";
import WistiaVideo from "./WistiaVideo";

/**
 * فيديو الخلفية بملء الشاشة (cover) بغضّ النظر عن ارتفاع القسم.
 * يُحسب العرض المطلوب من أبعاد القسم نفسه (نسبة الفيديو 9:16).
 */
export default function HeroVideo({ id }: { id: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const host = box?.parentElement;
    if (!box || !host) return;

    const update = () => {
      const r = host.getBoundingClientRect();
      setWidth(Math.ceil(Math.max(r.width, r.height * 0.5625)));
    };
    update();

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(update);
      observer.observe(host);
    }
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={boxRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: width === null ? "100%" : width }}
      >
        <WistiaVideo id={id} hero />
      </div>
    </div>
  );
}

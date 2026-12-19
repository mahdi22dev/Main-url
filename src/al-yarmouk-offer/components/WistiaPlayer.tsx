import { useEffect, useRef, useState } from "react";
import { cn } from "@/al-yarmouk-offer/utils/cn";

/** تحميل سكربت الوسم مرة واحدة لكل فيديو (نفس كود Wistia الرسمي) */
const injected = new Set<string>();
function injectMediaScript(mediaId: string) {
  if (injected.has(mediaId)) return;
  injected.add(mediaId);
  const s = document.createElement("script");
  s.src = `https://fast.wistia.com/embed/${mediaId}.js`;
  s.async = true;
  s.type = "module";
  document.head.appendChild(s);
}

function useInView<T extends HTMLElement>(rootMargin = "500px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

type Props = {
  mediaId: string;
  /** width / height — افتراضي 0.5625 (عمودي 9:16) */
  aspect?: string;
  /** فيديو الخلفية: تشغيل تلقائي صامت ومتكرر */
  background?: boolean;
  preload?: "none" | "metadata" | "auto";
  className?: string;
  shellClassName?: string;
};

export default function WistiaPlayer({
  mediaId,
  aspect = "0.5625",
  background = false,
  preload = "metadata",
  className,
  shellClassName,
}: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const elRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    injectMediaScript(mediaId);
  }, [mediaId]);

  useEffect(() => {
    const el = elRef.current;
    if (!el || !inView) return;
    el.setAttribute("media-id", mediaId);
    el.setAttribute("aspect", aspect);
    el.setAttribute("player-color", "D63462");
    if (background) {
      // وصفة Wistia الرسمية لفيديو الخلفية: تشغيل صامت متكرر بدون أي أدوات تحكم
      for (const a of ["autoplay", "muted", "playsinline"]) el.setAttribute(a, "");
      el.setAttribute("end-video-behavior", "loop");
      el.setAttribute("preload", "auto");
      el.setAttribute("fit-strategy", "cover");
      for (const a of [
        "big-play-button",
        "controls-visible-on-load",
        "play-bar-control",
        "play-pause-control",
        "volume-control",
        "settings-control",
        "fullscreen-control",
        "audio-description-control",
        "play-pause-notifier",
        "copy-link-and-thumbnail",
      ]) {
        el.setAttribute(a, "false");
      }
    } else {
      el.setAttribute("preload", preload);
    }
  }, [mediaId, aspect, background, preload, inView]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden bg-blush", className)}
      style={{
        aspectRatio: background ? undefined : String(aspect),
        backgroundImage: `url(https://fast.wistia.com/embed/medias/${mediaId}/swatch)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {inView && (
        <wistia-player
          ref={elRef}
          media-id={mediaId}
          className={cn("block h-full w-full", shellClassName)}
        />
      )}
    </div>
  );
}

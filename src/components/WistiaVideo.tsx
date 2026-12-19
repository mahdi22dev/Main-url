import { createElement, useEffect } from "react";

type Props = {
  id: string;
  aspect?: string;
  hero?: boolean;
};

/**
 * يحمّل سكربت الفيديو الخاص بكل معرّف مرة واحدة فقط (لا يُعاد تحميله).
 * ملف player.js مضاف في <head> داخل index.html.
 */
export default function WistiaVideo({ id, aspect = "0.5625", hero = false }: Props) {
  useEffect(() => {
    if (document.querySelector(`script[data-wistia-embed="${id}"]`)) return;
    const s = document.createElement("script");
    s.src = `https://fast.wistia.com/embed/${id}.js`;
    s.async = true;
    s.type = "module";
    s.dataset.wistiaEmbed = id;
    document.head.appendChild(s);
  }, [id]);

  const props: Record<string, unknown> = {
    "media-id": id,
    aspect,
    style: {
      "--swatch": `url('https://fast.wistia.com/embed/medias/${id}/swatch')`,
    },
  };

  // لون أزرار المشغل (التشغيل وشريط التحكم) بلون روز جولد ليتماشى مع الهوية
  if (!hero) {
    props["player-color"] = "#B84A69";
  }

  if (hero) {
    Object.assign(props, {
      autoplay: "true",
      muted: "true",
      "silent-autoplay": "allow",
      "end-video-behavior": "loop",
      "controls-visible-on-load": "false",
      "big-play-button": "false",
      playbar: "false",
      "play-button": "false",
      "volume-control": "false",
      "fullscreen-button": "false",
      "settings-control": "false",
    });
  }

  return createElement("wistia-player", props);
}

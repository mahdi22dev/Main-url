import type { DetailedHTMLProps, HTMLAttributes } from "react";

type WistiaPlayerAttributes = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  "media-id": string;
  aspect?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsinline?: boolean;
  preload?: "none" | "metadata" | "auto";
  "fit-strategy"?: "contain" | "cover" | "fill" | "none";
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "wistia-player": WistiaPlayerAttributes;
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "wistia-player": WistiaPlayerAttributes;
    }
  }
}

"use client";
import { type ImageProps } from "next/image";
import { PageImage } from "./cms/PageContent";
import { useEffect, useState } from "react";
let imageRequest: Promise<Record<string, string>> | undefined;
function requestImages() {
  imageRequest ??= fetch("/api/images/", { cache: "no-store" })
    .then(response => response.ok ? response.json() : {})
    .catch(() => ({}))
    .finally(() => { imageRequest = undefined; });
  return imageRequest;
}

export function CmsImage({ slot, field, ...props }: ImageProps & { slot: string; field?: string }) {
  const [override, setOverride] = useState<string>();
  useEffect(() => {
    let active = true;
    function refresh() {
      requestImages().then(images => { if (active) setOverride(images[slot]); });
    }
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, [slot]);
  return <PageImage field={field || `slot_${slot}`} section="Website images" {...props} alt={props.alt} src={override || props.src} unoptimized={!!override || props.unoptimized} />;
}

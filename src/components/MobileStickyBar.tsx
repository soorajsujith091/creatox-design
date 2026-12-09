"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText, PageLink } from "@/components/cms/PageContent";

import { Phone } from "lucide-react";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-3 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-[#0e0b0d]/85 p-1.5 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.65)] md:hidden"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
      role="complementary"
      aria-label="Quick actions"
    >
      <PageAnchor field="anchor_a9d340218_1" section="MobileStickyBar"
        href="tel:+918086082888"
        className="flex-1 flex items-center justify-center gap-2 rounded-full py-3 text-white/90 font-mono text-[12px] hover:bg-white/10 transition-colors"
        aria-label="Call now"
      >
        <Phone size={15} />
        <PageText field="cf9c5e9e7_1" section="Mobile Sticky Bar" label="Text">{"Call Now"}</PageText></PageAnchor>
      <PageLink field="cf9c5e9e7_2" section="Mobile Sticky Bar"
        href="/#contact"
        className="flex-1 flex items-center justify-center rounded-full py-3 bg-[#DC2626] text-white font-mono text-[12px] font-medium shadow-[0_6px_18px_rgba(220,38,38,0.45)] hover:bg-[#b91c1c] transition-colors"
      >
        <PageText field="cf9c5e9e7_3" section="Mobile Sticky Bar" label="Text">{"Start a Project →"}</PageText></PageLink>
    </div>
  );
}

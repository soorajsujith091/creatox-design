"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Layers3, Phone } from "lucide-react";
import { PrimeMedallion } from "./ui/PrimeMedallion";
import { usePathname } from "next/navigation";
import { PageAnchor, PageText, PageLink } from "@/components/cms/PageContent";
import { companyInfo } from "@/data/stats";
import "./mobile-sticky-bar.css";

const positions = [40, 120, 200, 280] as const;
type ActionIndex = 0 | 1 | 2 | 3;
const actionIcons = [null, Layers3, Phone, null] as const;

function HomeEmblem({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src="/images/creatox-emblem-red.png?v=2" width={22} height={22} alt="" />;
}

export function MobileStickyBar() {
  const pathname = usePathname();
  const initialAction = pathname === "/prime/" || pathname === "/prime" ? 3 : 0;
  const [active, setActive] = useState<ActionIndex>(initialAction);
  const reduced = useReducedMotion();
  const gradient = useId();
  const position = useSpring(positions[initialAction], { stiffness: 250, damping: 32, mass: 1 });
  const beadLeft = useTransform(position, x => `${x / 3.2}%`);
  const surface = useTransform(position, x =>
    {
      const center = Math.min(x, 200);
      const depth = 24 * Math.max(0, Math.min(1, (280 - x) / 80));
      return `M0 33 Q0 21 10 21 H${center - 30} C${center - 18} 21 ${center - 23} ${21 + depth} ${center} ${21 + depth} S${center + 18} 21 ${center + 30} 21 H250 C262 21 257 45 280 45 S298 21 310 21 Q320 21 320 33 V58 Q320 74 304 74 H16 Q0 74 0 58 Z`;
    }
  );
  const ActiveIcon = actionIcons[active];
  const phoneHref = `tel:${companyInfo.phone1.replace(/[^+\d]/g, "")}`;

  function highlight(index: ActionIndex) {
    setActive(index);
    if (reduced) position.jump(positions[index]);
    else position.set(positions[index]);
  }

  const interaction = (index: ActionIndex) => ({
    "data-highlighted": active === index,
    onPointerEnter: () => highlight(index),
    onFocus: () => highlight(index),
    onPointerDown: () => highlight(index),
  });

  return (
    <div className="cx-mobile-actions" role="navigation" aria-label="Quick navigation and contact">
      <svg className="cx-mobile-actions-surface" viewBox="0 0 320 75" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id={gradient} x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#0a0a0a" stopOpacity=".76" />
          <stop offset="1" stopColor="#0a0a0a" stopOpacity=".9" />
        </linearGradient></defs>
        <motion.path d={surface} fill={`url(#${gradient})`} stroke="#ffffff40" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.span className="cx-mobile-actions-bead" data-home={active === 0} data-prime={active === 3} style={{ left: beadLeft }} aria-hidden="true">
        {active !== 3 && (ActiveIcon ? <ActiveIcon size={17} /> : <HomeEmblem />)}
      </motion.span>
      <PageLink field="mobile_footer_home" section="Mobile Sticky Bar" href="/" className="cx-mobile-action" {...interaction(0)}>
        <HomeEmblem className="cx-mobile-action-icon" />
        Home
      </PageLink>
      <PageLink field="mobile_footer_services" section="Mobile Sticky Bar" href="/services/" prefetch={false} className="cx-mobile-action" {...interaction(1)}>
        <Layers3 className="cx-mobile-action-icon" size={17} aria-hidden="true" />
        Services
      </PageLink>
      <PageAnchor
        field="anchor_a9d340218_1" section="MobileStickyBar" href={phoneHref}
        className="cx-mobile-action" {...interaction(2)}
      >
        <Phone className="cx-mobile-action-icon" size={17} aria-hidden="true" />
        <PageText field="cf9c5e9e7_1" section="Mobile Sticky Bar" label="Text">{"Call Now"}</PageText>
      </PageAnchor>
      <PageLink
        field="mobile_footer_prime" section="Mobile Sticky Bar" href="/prime/" prefetch={false}
        className="cx-mobile-action cx-mobile-action-prime" aria-current={initialAction === 3 ? "page" : undefined} {...interaction(3)}
      >
        <span className="cx-mobile-action-icon"><PrimeMedallion /></span>
        Prime
      </PageLink>
    </div>
  );
}

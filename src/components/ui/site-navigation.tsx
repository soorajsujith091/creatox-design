"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText, PageLink } from "@/components/cms/PageContent";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";

import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { innerServices } from "@/data/inner-services";
import { MenuToggleIcon } from "./menu-toggle-icon";
import FloatingMenu from "./liquid-morph-floating-menu";
import { PrimeMedallion } from "./PrimeMedallion";
import "./site-navigation.css";

const about = [
  { label: "About us", href: "/about-us/" }, { label: "Our clients", href: "/our-clients/" },
  { label: "Our team", href: "/our-team/" }, { label: "Careers", href: "/career/" },
  { label: "Life at Creatox", href: "/lifecreatox/" },
];
const aboutGroups = [
  {
    id: "about-agency",
    eyebrow: "",
    title: "",
    items: [
      { label: "About us", href: "/about-us/" },
      { label: "Our clients", href: "/our-clients/" },
      { label: "Our team", href: "/our-team/" },
      { label: "Careers", href: "/career/" },
      { label: "Life at Creatox", href: "/lifecreatox/" },
    ],
  },
];
const services = [{ label: "All services", href: "/services/" }, ...innerServices.map(s => ({ label: s.title, href: `/service/${s.slug}/` }))];
const serviceGroups = [
  {
    id: "design",
    eyebrow: "",
    title: "Design &\nExperience",
    items: [
      { label: "Branding & Design", href: "/service/branding-and-design/" },
      { label: "Creative Web Design", href: "/service/creative-branding/" },
      { label: "Productions", href: "/service/productions/" },
      { label: "All services", href: "/services/" },
    ],
  },
  {
    id: "build",
    eyebrow: "",
    title: "Build &\nTransform",
    items: [
      { label: "Web & Mobile Apps", href: "/service/web-and-mobile-apps/" },
      { label: "E-commerce Development", href: "/service/e-commerce-development/" },
      { label: "Custom Software Development", href: "/service/custom-software-development/" },
      { label: "CRM Solutions", href: "/service/crm-solutions/" },
      { label: "ERP & Business Automation", href: "/service/erp-business-automation/" },
      { label: "API Integration", href: "/service/api-integration/" },
    ],
  },
  {
    id: "grow",
    eyebrow: "",
    title: "Market & Grow",
    items: [
      { label: "Social Media Management", href: "/service/social-media-management/" },
      { label: "Ads & Campaigns", href: "/service/ads-and-campaigns/" },
      { label: "Search Engine Optimisation", href: "/service/seo/" },
      { label: "Advertising", href: "/service/advertising/" },
      { label: "Influencer Marketing & PR", href: "/service/influencer-marketing-pr-pays/" },
    ],
  },
];

function ServiceMegaArt({ id, isOpen }: { id: string; isOpen: boolean }) {
  if (id === "about-agency") {
    return isOpen ? (
      <video
        src="/videos/creatox-intro.mp4"
        className="h-full w-full rounded-xl object-contain"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
    ) : null;
  }
  if (id === "campaigns-spotlight") {
    return isOpen ? (
      <img
        src="/images/Screenshot 2026-12-04 163826.png"
        alt="Campaigns"
        className="h-full w-full rounded-xl object-cover"
      />
    ) : null;
  }
  if (id === "about-culture") {
    return (
      <svg viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cx-clt-g1" x1="25" y1="15" x2="115" y2="85" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff555b" stopOpacity="0.95" />
            <stop offset="1" stopColor="#dc0208" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <circle cx="70" cy="38" r="14" fill="rgba(220,2,8,0.16)" stroke="url(#cx-clt-g1)" strokeWidth="1.3" />
        <circle cx="44" cy="60" r="11" fill="rgba(220,2,8,0.14)" stroke="#ff898d" strokeWidth="1.2" />
        <circle cx="96" cy="60" r="11" fill="rgba(255,85,91,0.16)" stroke="#ffc4c5" strokeWidth="1.2" />
        <path d="M53 52L61 45M87 52L79 45M55 62H85" stroke="#f5f5f5" strokeWidth="1.1" strokeDasharray="2 2" strokeOpacity="0.8" />
        <circle cx="70" cy="38" r="4" fill="#fff" />
      </svg>
    );
  }
  if (id === "design") {
    return (
      <svg viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cx-des-g1" x1="20" y1="15" x2="120" y2="85" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff686b" stopOpacity="0.9" />
            <stop offset="1" stopColor="#dc0208" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="cx-des-g2" x1="35" y1="25" x2="100" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff555b" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ff555b" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path d="M22 36L70 14L118 36L70 58L22 36Z" fill="rgba(255,255,255,0.06)" stroke="url(#cx-des-g1)" strokeWidth="1.2" />
        <path d="M36 52L76 34L112 50L72 68L36 52Z" fill="rgba(255,85,91,0.14)" stroke="url(#cx-des-g2)" strokeWidth="1.3" />
        <path d="M48 66L78 52L104 64L74 78L48 66Z" fill="rgba(220,2,8,0.16)" stroke="#ff898d" strokeWidth="1.2" />
        <rect x="64" y="42" width="14" height="14" rx="3" transform="rotate(-24 64 42)" fill="rgba(220,2,8,0.35)" stroke="#ff898d" strokeWidth="1.1" />
        <circle cx="43" cy="36" r="2.2" fill="#ffc4c5" />
        <circle cx="96" cy="54" r="2" fill="#ff898d" />
      </svg>
    );
  }
  if (id === "build") {
    return (
      <svg viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cx-bld-g1" x1="30" y1="15" x2="115" y2="85" gradientUnits="userSpaceOnUse">
            <stop stopColor="#dc0208" stopOpacity="0.95" />
            <stop offset="1" stopColor="#a50106" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path d="M70 22L92 33V55L70 66L48 55V33L70 22Z" fill="rgba(220,2,8,0.15)" stroke="url(#cx-bld-g1)" strokeWidth="1.4" />
        <path d="M70 22V44M70 44L92 33M70 44L48 33M70 44V66" stroke="#ff898d" strokeWidth="1.1" strokeOpacity="0.8" />
        <path d="M32 62L46 55L60 62L46 69L32 62Z" fill="rgba(220,2,8,0.14)" stroke="#dc0208" strokeWidth="1.1" />
        <path d="M80 62L94 55L108 62L94 69L80 62Z" fill="rgba(220,2,8,0.16)" stroke="#ff555b" strokeWidth="1.1" />
        <path d="M56 76L70 69L84 76L70 83L56 76Z" fill="rgba(220,2,8,0.18)" stroke="#ff898d" strokeWidth="1.1" />
        <path d="M46 55V45L54 41M94 55V45L86 41" stroke="rgba(255,137,141,0.55)" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cx-grw-g1" x1="25" y1="75" x2="115" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff686b" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ff9e9f" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="cx-grw-bar" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ff686b" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ff686b" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect x="30" y="60" width="11" height="18" rx="3" fill="url(#cx-grw-bar)" stroke="#ff686b" strokeWidth="1" />
      <rect x="48" y="51" width="11" height="27" rx="3" fill="url(#cx-grw-bar)" stroke="#ff686b" strokeWidth="1" />
      <rect x="66" y="41" width="11" height="37" rx="3" fill="url(#cx-grw-bar)" stroke="#ff555b" strokeWidth="1" />
      <rect x="84" y="30" width="11" height="48" rx="3" fill="url(#cx-grw-bar)" stroke="#ff9e9f" strokeWidth="1" />
      <path d="M26 62L48 49L68 42L104 20" stroke="url(#cx-grw-g1)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M95 19H105V29" stroke="#ff9e9f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="105" cy="20" r="3" fill="#fff" />
    </svg>
  );
}
const campaigns = [
  { label: "Malabar Jalolsavam 2026", href: "/malabar-jalolsavam/" },
  { label: "Grand Malabar Expo 2025", href: "/grand-malabar-expo/" },
];
const campaignGroups = [
  {
    id: "campaigns-spotlight",
    eyebrow: "",
    title: "",
    items: campaigns,
  },
];
const links = [{ label: "Prime", href: "/prime/" }, { label: "Case studies", href: "/case-studies/" }, { label: "Works", href: "/projects/" }];

export function SiteNavigation() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAt = useRef<Record<string, number>>({});
  const [mobile, setMobile] = useState(false);
  const [mobileScroll, setMobileScroll] = useState<"top" | "up" | "down">("top");
  const sticky = mobile && mobileScroll !== "top";

  useEffect(() => {
    if (!mobile) return;
    let previous = Math.max(0, window.scrollY);
    setMobileScroll(previous > 10 ? "up" : "top");
    const update = () => {
      const current = Math.max(0, window.scrollY);
      if (current <= 10) {
        previous = current;
        setMobileScroll("top");
      } else if (previous <= 10 || Math.abs(current - previous) >= 6) {
        setMobileScroll(current > previous ? "down" : "up");
        previous = current;
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [mobile, pathname]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const handleMenuEnter = useCallback((name: string) => {
    clearCloseTimer();
    setOpenMenu((prev) => {
      if (prev !== name) {
        hoverOpenedAt.current[name] = Date.now();
      }
      return name;
    });
  }, [clearCloseTimer]);

  const handleMenuLeave = useCallback((name: string) => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      setOpenMenu((prev) => (prev === name ? null : prev));
    }, 180);
  }, [clearCloseTimer]);

  const handleTriggerClick = useCallback((name: string) => {
    clearCloseTimer();
    setOpenMenu((prev) => {
      if (prev !== name) {
        hoverOpenedAt.current[name] = 0;
        return name;
      }
      if (Date.now() - (hoverOpenedAt.current[name] ?? 0) < 350) {
        return name;
      }
      return null;
    });
  }, [clearCloseTimer]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  useEffect(() => {
    const header = root.current;
    if (!header) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let visible = false;
      let played = false;
      const context = gsap.context(() => {
        const entrance = gsap.timeline({ paused: true }).fromTo(
          // Animate the triggers so their full-width dropdowns stay anchored to the header.
          header.querySelectorAll(".cx-brand, .cx-desktop > a, .cx-desktop > .cx-nav-group > .cx-nav-trigger, .cx-nav-phone-wrap, .cx-nav-contact, .cx-nav-toggle"),
          { autoAlpha: 0, y: -16 },
          { autoAlpha: 1, y: 0, duration: .85, stagger: .065, ease: "power3.out", clearProps: "transform,opacity,visibility" },
        );
        const play = () => {
          if (visible && !played && !document.querySelector("[data-site-preloader]")) {
            played = true;
            entrance.play();
            overlayObserver.disconnect();
            observer.disconnect();
          }
        };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; play(); });
        const overlayObserver = new MutationObserver(play);
        observer.observe(header);
        overlayObserver.observe(document.body, { childList: true, subtree: true });
        return () => { observer.disconnect(); overlayObserver.disconnect(); };
      }, header);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1100px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const active = (href: string) => pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
  const close = () => {
    clearCloseTimer();
    setOpen(false);
    setOpenMenu(null);
    root.current?.querySelectorAll("details[open]").forEach(el => el.removeAttribute("open"));
  };
  useEffect(() => {
    clearCloseTimer();
    setOpen(false);
    setOpenMenu(null);
  }, [pathname, clearCloseTimer]);
  useEffect(() => {
    if (!open) { dialog.current?.close(); return; }
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; dialog.current?.close(); };
  }, [open]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        clearCloseTimer();
        setOpenMenu(null);
        root.current?.querySelectorAll("details[open]").forEach(el => el.removeAttribute("open"));
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearCloseTimer();
        const activeDropdown = root.current?.querySelector(".cx-nav-group.is-open > .cx-nav-dropdown");
        if (activeDropdown?.contains(document.activeElement)) {
          activeDropdown.parentElement?.querySelector<HTMLButtonElement>(".cx-nav-trigger")?.focus();
        }
        setOpenMenu(null);
        root.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(el => { el.open = false; el.querySelector("summary")?.focus(); });
      }
    };
    const resize = () => {
      if (window.innerWidth > 1100) setOpen(false);
      else { clearCloseTimer(); setOpenMenu(null); }
    };
    document.addEventListener("pointerdown", dismiss); document.addEventListener("keydown", escape); window.addEventListener("resize", resize);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); window.removeEventListener("resize", resize); };
  }, [clearCloseTimer]);
  const isGroupActive = (items: typeof about) =>
    items.some(link => active(link.href) || (link.href !== "/" && pathname.startsWith(link.href)));

  const group = (label: string, items: typeof about) => {
    const isAct = isGroupActive(items);
    const isOpen = openMenu === label;
    const cols = label === "Services" ? serviceGroups : label === "About" ? aboutGroups : label === "Campaigns" ? campaignGroups : null;
    if (cols) {
      const mod = label === "Services" ? "cx-nav-services" : "cx-nav-about";
      const megaClass = label === "Services" ? "cx-services-mega" : "cx-about-mega";
      return (
        <div
          className={`cx-nav-group ${mod}${isAct ? " is-active" : ""}${isOpen ? " is-open" : ""}`}
          onMouseEnter={() => handleMenuEnter(label)}
          onMouseLeave={() => handleMenuLeave(label)}
        >
          <button
            type="button"
            className={`cx-nav-trigger${isAct ? " is-active" : ""}`}
            aria-expanded={isOpen}
            aria-haspopup="true"
            onClick={() => handleTriggerClick(label)}
          >
            <PageText field="234318f05_1" section="site navigation" label="Text">{label}</PageText>
            <ChevronDown size={13} aria-hidden="true" />
          </button>
          <div className={`cx-nav-dropdown ${megaClass}`}>
            <div className="cx-nav-dropdown-scroll" data-lenis-prevent>
              <div className="cx-mega-grid">
                {cols.map((col, colIndex) => (
                  <div key={col.id} className={`cx-mega-col cx-mega-col-${col.id}`} style={{ transitionDelay: isOpen ? `${200 + colIndex * 45}ms` : "0ms" }}>
                    <div className={`cx-mega-visual cx-mega-visual-${col.id}`}>
                      <ServiceMegaArt id={col.id} isOpen={isOpen} />
                    </div>
                    {col.eyebrow && <span className="cx-mega-eyebrow">{col.eyebrow}</span>}
                    {col.title && (
                      <h4 className="cx-mega-heading">
                        {col.title.split("\n").map((line, i) => (
                          <span key={i}>
                            {line}
                            {i === 0 && col.title.includes("\n") && <br />}
                          </span>
                        ))}
                      </h4>
                    )}
                    <div className="cx-mega-links">
                      {col.items.map((link) => (
                        <PageLink
                          field="234318f05_2"
                          section="site navigation"
                          key={link.href}
                          href={link.href}
                          aria-current={active(link.href) ? "page" : undefined}
                          onClick={close}
                        >
                          <span className="cx-dropdown-link-label">
                            <PageText field="234318f05_3" section="site navigation" label="Text">{link.label}</PageText>
                          </span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </PageLink>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div
        className={`cx-nav-group${isAct ? " is-active" : ""}${isOpen ? " is-open" : ""}`}
        onMouseEnter={() => handleMenuEnter(label)}
        onMouseLeave={() => handleMenuLeave(label)}
      >
        <button
          type="button"
          className={`cx-nav-trigger${isAct ? " is-active" : ""}`}
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => handleTriggerClick(label)}
        >
          <PageText field="234318f05_1" section="site navigation" label="Text">{label}</PageText>
          <ChevronDown size={13} aria-hidden="true" />
        </button>
        <div className="cx-nav-dropdown">
          <div className="cx-nav-dropdown-scroll" data-lenis-prevent>
            {items.map((link) => (
              <PageLink field="234318f05_2" section="site navigation" key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} onClick={close}>
                <span className="cx-dropdown-link-label"><PageText field="234318f05_3" section="site navigation" label="Text">{link.label}</PageText></span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </PageLink>
            ))}
          </div>
        </div>
      </div>
    );
  };
  const header = <header ref={root} className={`cx-site-header cx-header-2${sticky ? " is-scrolled" : ""}${open ? " is-open" : ""}${sticky && mobileScroll === "down" && !open ? " is-scroll-hidden" : ""}`}>
    <PageLink field="234318f05_4" section="site navigation" href="/" className="cx-brand" aria-label="Creatox Designs home"><BrandLogo className="cx-brand-image" priority /></PageLink>
    <nav className="cx-desktop" aria-label="Main navigation">
      <PageLink field="234318f05_5" section="site navigation" href="/" aria-current={active("/") ? "page" : undefined}><PageText field="234318f05_6" section="site navigation" label="Text">{"Home"}</PageText></PageLink>
      {group("About", about)}
      {group("Services", services)}
      {group("Campaigns", campaigns)}
      {links.filter(link => link.href !== "/prime/").map(link => <PageLink field="234318f05_7" section="site navigation" key={link.href} href={link.href} prefetch={false} aria-current={active(link.href) ? "page" : undefined}><PageText field="234318f05_8" section="site navigation" label="Text">{link.label}</PageText></PageLink>)}
      <PageLink field="234318f05_19" section="site navigation" href="/blog/" prefetch={false} aria-current={active("/blog/") ? "page" : undefined}><PageText field="234318f05_20" section="site navigation" label="Text">{"Blog"}</PageText></PageLink>
    </nav>
    <div className="cx-header-actions">
      <PageLink field="234318f05_7" section="site navigation" href="/prime/" prefetch={false} className="cx-nav-prime" aria-label="Creatox Prime" aria-current={active("/prime/") ? "page" : undefined}>
        <PrimeMedallion /><span><PageText field="234318f05_8" section="site navigation" label="Text">Prime</PageText></span>
      </PageLink>
      <div className="cx-nav-phone-wrap">
        <PageAnchor
          field="234318f05_22"
          section="site navigation"
          href="tel:+918086082888"
          className="cx-nav-phone-btn"
          aria-label="Call +91 80860 82 888"
          onClick={close}
        >
          <span className="cx-nav-phone-icon" aria-hidden="true">
            <Phone size={16} />
          </span>
        </PageAnchor>
        <span className="cx-nav-phone-popup" aria-hidden="true">
          <PageText field="234318f05_25" section="site navigation" label="Text">{"+91 80860 82 888"}</PageText>
        </span>
      </div>
      <PageLink field="234318f05_9" section="site navigation" href="/contact-us/" prefetch={false} className="cx-nav-contact"><PageText field="234318f05_10" section="site navigation" label="Text">{"Let’s talk"}</PageText><ArrowUpRight size={16} aria-hidden="true" /></PageLink>
    </div>
    <button ref={trigger} className="cx-nav-toggle" type="button" aria-label="Open navigation" aria-expanded={open} aria-haspopup="dialog" aria-controls="cx-mobile-navigation" onClick={() => setOpen(true)}><MenuToggleIcon open={open} /></button>
    <dialog ref={dialog} id="cx-mobile-navigation" className="cx-mobile-dialog" aria-label="Site navigation" onCancel={() => setOpen(false)} onClose={() => { setOpen(false); trigger.current?.focus(); }} data-lenis-prevent>
      <div className="cx-mobile-top"><PageLink field="234318f05_11" section="site navigation" href="/" onClick={close} aria-label="Creatox home"><BrandLogo className="cx-brand-image" /></PageLink><button type="button" aria-label="Close navigation" onClick={close}><MenuToggleIcon open={open} /></button></div>
      <nav aria-label="Mobile navigation"><PageLink field="234318f05_12" section="site navigation" href="/" onClick={close} aria-current={active("/") ? "page" : undefined}><PageText field="234318f05_13" section="site navigation" label="Text">{"Home"}</PageText><ArrowUpRight size={19} /></PageLink>{[{ label: "About", items: about }, { label: "Services", items: services }, { label: "Campaigns", items: campaigns }].map(group => <details key={group.label}><summary><PageText field="234318f05_14" section="site navigation" label="Text">{group.label}</PageText><ChevronDown size={20} /></summary><div>{group.label === "Services" ? serviceGroups.map((sg, sgIdx) => (<div key={sg.id} className="mb-4 last:mb-0"><div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF1E27] mb-2 mt-2">{`${sgIdx + 1}. ${sg.title.replace("\n", " ")}`}</div>{sg.items.map((link, index) => <PageLink field="234318f05_15" section="site navigation" style={{ animationDelay: `${index * .035}s` }} key={link.href} href={link.href} onClick={close} aria-current={active(link.href) ? "page" : undefined}><PageText field="234318f05_16" section="site navigation" label="Text">{link.label}</PageText><ArrowUpRight size={15} /></PageLink>)}</div>)) : group.items.map((link, index) => <PageLink field="234318f05_15" section="site navigation" style={{ animationDelay: `${index * .035}s` }} key={link.href} href={link.href} onClick={close} aria-current={active(link.href) ? "page" : undefined}><PageText field="234318f05_16" section="site navigation" label="Text">{link.label}</PageText><ArrowUpRight size={15} /></PageLink>)}</div></details>)}{links.map(link => <PageLink field="234318f05_17" section="site navigation" key={link.href} href={link.href} onClick={close} aria-current={active(link.href) ? "page" : undefined}><PageText field="234318f05_18" section="site navigation" label="Text">{link.label}</PageText><ArrowUpRight size={19} /></PageLink>)}<PageLink field="234318f05_19" section="site navigation" href="/blog/" onClick={close}><PageText field="234318f05_20" section="site navigation" label="Text">{"Blog & insights"}</PageText><ArrowUpRight size={19} /></PageLink></nav>
      <PageAnchor field="anchor_917dbafbc_1" section="site-navigation" className="cx-mobile-email" href="mailto:hello@creatoxdesigns.com"><PageText field="234318f05_21" section="site navigation" label="Text">{"hello@creatoxdesigns.com"}</PageText></PageAnchor>
    </dialog>
  </header>;
  // Keep the floating header above the homepage's stacked section contexts.
  const groupedServices = serviceGroups.flatMap((sg, idx) => [
    { label: `${idx + 1}. ${sg.title.replace("\n", " ")}`, href: `#${sg.id}`, isHeading: true },
    ...sg.items,
  ]);
  return <>
    <div className="cx-header-slot">{sticky ? createPortal(header, document.body) : header}</div><FloatingMenu items={[{ label: "Home", href: "/" }, { label: "About", children: about }, { label: "Services", children: groupedServices }, { label: "Campaigns", children: campaigns }, ...links, { label: "Blog & insights", href: "/blog/" }]} /></>;
}

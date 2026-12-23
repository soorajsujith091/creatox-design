import Image from "next/image";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { InnerHeroNavigation } from "./hero-navigation";
import { Reveal } from "./interactions";
import "./prime-page.css";
import { DaylightRevealHero } from "./PrimeRevealHero";
import { PrimeEmblem } from "@/components/sections/PrimeEmblem";

const services = [
  {
    title: "Premium Brand Strategy & Positioning",
    description: "Build a distinctive brand identity that reflects your ambition, communicates your value and strengthens your market presence.",
    offerings: ["Brand strategy and positioning", "Corporate brand identity", "Brand communication strategy", "Brand transformation and repositioning", "Market research and audience insights", "Creative direction and brand storytelling"],
  },
  {
    title: "Brand Launch & Market Entry Campaigns",
    description: "Make your next big launch impossible to ignore. We develop comprehensive launch campaigns that build anticipation, generate visibility and sustain momentum.",
    offerings: ["New brand and product launches", "Showroom and business inaugurations", "Pre-launch marketing campaigns", "Launch-day marketing and media coverage", "Post-launch engagement campaigns", "Regional market entry strategies"],
  },
  {
    title: "Integrated 360° Marketing",
    description: "A unified marketing approach that connects your brand with audiences across digital, traditional and experiential platforms.",
    offerings: ["Integrated marketing strategies", "Digital and offline campaigns", "Multi-platform advertising", "Outdoor and mass media marketing", "Seasonal and promotional campaigns", "Regional and multi-location marketing"],
  },
  {
    title: "Event & Experiential Marketing",
    description: "Transform events into powerful brand experiences that engage audiences and create meaningful connections.",
    offerings: ["Corporate event marketing", "Exhibition and trade show promotions", "Anniversary and milestone campaigns", "Brand activation campaigns", "Event branding and communication", "Pre-event, live-event and post-event marketing", "Event media and production coverage"],
  },
  {
    title: "Corporate Digital Marketing",
    description: "Strategic digital marketing designed for established businesses seeking stronger visibility, consistent communication and measurable growth.",
    offerings: ["Premium social media management", "Corporate content strategy", "Performance marketing", "Search engine marketing", "Reputation and brand visibility", "Corporate website and digital experiences", "Marketing analytics and insights"],
  },
  {
    title: "Influencer & Celebrity Marketing",
    description: "Connect your brand with relevant personalities, creators and communities to amplify reach and strengthen audience engagement.",
    offerings: ["Influencer campaign strategy", "Celebrity collaborations", "Regional creator partnerships", "Brand ambassador campaigns", "Influencer-led content production", "Campaign coordination and amplification"],
  },
  {
    title: "Premium Advertising & Creative Campaigns",
    description: "Powerful ideas brought to life through distinctive creative communication and professional production.",
    offerings: ["Advertising campaign concepts", "Commercial advertisements", "Brand films", "Corporate films", "Campaign photography", "Creative storytelling", "AI-powered advertising content"],
  },
  {
    title: "Strategic Marketing Partnerships",
    description: "A long-term marketing partnership for businesses looking for a dedicated team to manage their brand communication and marketing initiatives.",
    offerings: ["Strategic marketing consultation", "Annual marketing strategy", "Dedicated account management", "Integrated campaign execution", "Creative and production support", "Continuous brand development"],
  },
];

const industries = ["Retail & Lifestyle", "Furniture & Home Interiors", "Real Estate & Construction", "Automotive", "Healthcare & Wellness", "Hospitality & Tourism", "Education & Institutions", "Food & Beverage", "Manufacturing & Industrial", "Corporate & Enterprise Businesses", "Events & Exhibitions"];

const approach = [
  ["Discover", "We understand your business, market, audience and ambitions."],
  ["Strategise", "We develop a clear marketing direction aligned with your brand and business objectives."],
  ["Create", "We transform strategies into compelling concepts, campaigns and brand experiences."],
  ["Execute", "We bring campaigns to life across relevant platforms through coordinated professional execution."],
  ["Amplify", "We maximise visibility through digital advertising, media, influencers and integrated marketing channels."],
  ["Evolve", "We evaluate campaign performance, identify opportunities and continuously refine our approach."],
];

const reasons = [
  ["Strategy Before Execution", "Every campaign begins with a clear understanding of your business and its objectives."],
  ["Integrated Expertise", "Creative, digital, production and marketing capabilities working together under one ecosystem."],
  ["Premium Creative Standards", "Distinctive concepts, professional communication and quality-focused execution."],
  ["Large-Scale Campaign Capabilities", "Coordinated marketing solutions for major launches, corporate campaigns and brand activations."],
  ["Business-Focused Marketing", "Marketing initiatives designed around brand growth, audience engagement and meaningful business outcomes."],
  ["Long-Term Brand Partnerships", "We believe in building lasting relationships rather than delivering isolated campaigns."],
];

const selectedWork = [
  { name: "Grand Malabar Expo", category: "Integrated event marketing", image: "/images/grand-expo-full-branding.jpg", href: "/grand-malabar-expo/" },
  { name: "Hotel Grand Benale", category: "Brand launch & digital experience", image: "/images/grand-benale-hero.jpg", href: "/portfolio/hotel-grand-benale-website-launch-campaign/" },
  { name: "Amana Toyota", category: "Corporate digital marketing", image: "/images/works/SELECTED CREATOX WORK1.jpeg", href: "/portfolio/amana-toyota-digital-marketing-case-study/" },
];

export function PrimePage() {
  return (
    <div className="prime-page">
      <div className="prime-hero prime-reveal-hero">
        <InnerHeroNavigation overlay />
        <DaylightRevealHero ctaHref="/contact-us/" />
      </div>

      <section className="prime-wrap prime-section prime-about" aria-labelledby="prime-about-title">
        <Reveal duration={1.6} className="prime-about-copy"><p className="prime-label">About Creatox Prime</p><h2 id="prime-about-title">Beyond conventional<br /><em>marketing.</em></h2><p>Creatox Prime is the premium marketing division of Creatox Designs, created for established businesses, ambitious brands and organisations looking to elevate their market presence.</p><p>We go beyond conventional digital marketing by combining strategic brand development, creative communication, professional production, mass marketing and experiential campaigns into one integrated approach. Whether it is launching a new brand, entering a new market, celebrating a business milestone or transforming an existing brand, we bring the right strategy, creativity and execution together.</p></Reveal>
        <Reveal duration={1.6} delay={.18} className="prime-about-emblem"><PrimeEmblem /></Reveal>
      </section>

      <section id="prime-services" className="prime-wrap prime-section" aria-labelledby="prime-services-title">
        <Reveal duration={1.6} className="prime-section-heading"><div><p className="prime-label">Our services</p><h2 id="prime-services-title">Built for ambition.</h2></div><p>Integrated capabilities for the next stage of your brand.</p></Reveal>
        {[0].map((offset) => {
          const cards: DealCard[] = services.map((service, index) => ({
            label: [service.title, service.description, ...service.offerings].join(". "),
            content: (
              <article className="prime-deal-face">
                <div className="prime-deal-content">
                  <p className="prime-service-number">{String(offset + index + 1).padStart(2, "0")}</p>
                  <h3>{service.title}</h3>
                  <p className="prime-deal-description">{service.description}</p>
                  <ul>{service.offerings.map((offering) => <li key={offering}>{offering}</li>)}</ul>
                </div>
              </article>
            ),
          }));
          return <CardDeal key={offset} cards={cards} columns={4} tint="#d3ad65" tintInk="#211608" aspect={0.8} minCardHeight={350} bendCards={false} fullWidth radius={18} length={2.2} headroom={0.07} footroom={0.1} />;
        })}
      </section>

      <section className="prime-industries" aria-labelledby="prime-industries-title">
        <div className="prime-wrap prime-section prime-industries-inner"><Reveal duration={1.6}><p className="prime-label">Industries we serve</p><h2 id="prime-industries-title">Different industries.<br /><em>Shared ambition.</em></h2></Reveal><Reveal duration={1.6} delay={.18}><ul className="prime-industry-list">{industries.map(industry => <li key={industry}>{industry}</li>)}</ul></Reveal></div>
      </section>

      <section className="prime-wrap prime-section" aria-labelledby="prime-approach-title">
        <Reveal duration={1.6} className="prime-section-heading"><div><p className="prime-label">Our approach</p><h2 id="prime-approach-title">From vision to impact.</h2></div></Reveal>
        <ol className="prime-process-list">{approach.map(([title, description], index) => <li key={title}><Reveal duration={1.6} delay={(index % 2) * .1} className="prime-process-step"><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></Reveal></li>)}</ol>
      </section>

      <section className="prime-wrap prime-section" aria-labelledby="prime-why-title">
        <Reveal duration={1.6} className="prime-section-heading"><div><p className="prime-label">Why Creatox Prime?</p><h2 id="prime-why-title">The difference is in<br /><em>the details.</em></h2></div></Reveal>
        <div className="prime-reasons-grid">{reasons.map(([title, description], index) => <Reveal duration={1.6} delay={(index % 3) * .12} className="prime-reason" key={title}><h3>{title}</h3><p>{description}</p></Reveal>)}</div>
      </section>

      <section className="prime-wrap prime-section" aria-labelledby="prime-work-title">
        <Reveal duration={1.6} className="prime-section-heading"><div><p className="prime-label">Selected work</p><h2 id="prime-work-title">Ideas that became impact.</h2></div><Link className="prime-text-link" href="/case-studies/">Explore our work <ArrowUpRight size={18} aria-hidden="true" /></Link></Reveal>
        <Reveal duration={1.6} delay={.12}><p className="prime-work-intro">Explore our brand launches, integrated marketing campaigns, corporate associations and creative experiences.</p></Reveal>
        <div className="prime-work-grid">{selectedWork.map((work, index) => <Reveal duration={1.6} delay={index * .14} key={work.href} className="prime-work-card"><Link href={work.href}><div className="prime-work-image"><Image src={work.image} alt={`${work.name} campaign by Creatox`} fill sizes="(max-width: 767px) 92vw, 32vw" /></div><div className="prime-work-caption"><div><p>{work.category}</p><h3>{work.name}</h3></div><ArrowUpRight size={22} aria-hidden="true" /></div></Link></Reveal>)}</div>
      </section>

      <section className="prime-final" aria-labelledby="prime-final-title"><Reveal duration={1.6} className="prime-wrap prime-section"><p className="prime-label">Built for ambitious brands.</p><h2 id="prime-final-title">Let's create something<br /><em>extraordinary.</em></h2><p>Your brand deserves more than ordinary marketing. Partner with Creatox Prime to build stronger brand experiences, reach wider audiences and unlock new possibilities.</p><div className="prime-actions"><Link className="prime-button" href="/contact-us/">Discuss your brand <ArrowUpRight size={18} aria-hidden="true" /></Link><Link className="prime-text-link" href="/contact-us/">Schedule a consultation <ArrowUpRight size={18} aria-hidden="true" /></Link></div></Reveal></section>
    </div>
  );
}









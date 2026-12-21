"use client";

import Link from "next/link";
import { PrimeEmblem } from "./PrimeEmblem";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/inner/interactions";
import "@/components/inner/prime-page.css";

export function PrimeIntro() {
  return <section className="prime-home-intro" aria-labelledby="prime-home-title">
    <div className="prime-wrap prime-home-inner">
      <Reveal className="prime-home-copy">
        <p className="prime-label">Creatox Prime</p>
        <h2 id="prime-home-title">Built for ambitious brands.</h2>
        <p>Premium brand strategy, large-scale marketing, major launches and integrated campaigns. We bring strategy, creativity and execution together to create powerful brand experiences.</p>
        <Link className="prime-button" href="/prime/">Explore Creatox Prime <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </Reveal>
      <PrimeEmblem />
    </div>
  </section>;
}

"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/inner/interactions";
import "@/components/inner/prime-page.css";

function CoinPlaceholder() {
  return <div className="prime-coin-placeholder" aria-hidden="true"><img src="/images/creatox-emblem-red.png" alt="" /></div>;
}

const EmblemCoin = dynamic(() => import("@/components/ui/emblem-coin"), {
  ssr: false,
  loading: CoinPlaceholder,
});

export function PrimeIntro() {
  const coinRef = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(coinRef, { once: true, margin: "200px" });

  return <section className="prime-home-intro" aria-labelledby="prime-home-title">
    <div className="prime-wrap prime-home-inner">
      <Reveal className="prime-home-copy">
        <p className="prime-label">Creatox Prime</p>
        <h2 id="prime-home-title">Built for ambitious brands.</h2>
        <p>Premium brand strategy, large-scale marketing, major launches and integrated campaigns. We bring strategy, creativity and execution together to create powerful brand experiences.</p>
        <Link className="prime-button" href="/prime/">Explore Creatox Prime <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </Reveal>
      <div className="prime-home-coin" ref={coinRef}>
        {nearViewport ? <EmblemCoin
          logoSrc="/images/creatox-emblem-red.png"
          logoText="CX"
          topText="CREATOX PRIME"
          leftText="STRATEGY"
          rightText="CREATIVITY"
          bottomText="EST. 2019"
          tagline="BUILT FOR AMBITION"
          metal="gold"
          roundness={3.2}
          logoScale={1.15}
          label="Creatox Prime gold emblem coin"
        /> : <CoinPlaceholder />}
      </div>
    </div>
  </section>;
}

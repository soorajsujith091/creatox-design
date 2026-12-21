"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";

function CoinPlaceholder() {
  return <div className="prime-coin-placeholder" aria-hidden="true"><img src="/images/creatox-emblem-red.png" alt="" /></div>;
}

const EmblemCoin = dynamic(() => import("@/components/ui/emblem-coin"), { ssr: false, loading: CoinPlaceholder });

export function PrimeEmblem() {
  const coinRef = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(coinRef, { once: true, margin: "200px" });
  return (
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
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

import { topClientLogos as logos } from "@/data/top-client-logos";

export function ClientLogoCloud() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="client-logo-cloud">
      <div className="client-logo-cloud-header">
        <span>Selected clients</span>
        <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play client logos" : "Pause client logos"}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
      <div className="client-logo-cloud-viewport" data-paused={paused}>
        <div className="client-logo-cloud-track">
          {[false, true].map(duplicate => (
            <ul key={String(duplicate)} className="client-logo-cloud-row" aria-hidden={duplicate || undefined}>
              {logos.map(logo => (
                <li key={logo.name}>
                  {logo.sunitha ? <span className="client-sunitha-logo" role="img" aria-label={logo.name} /> : logo.file ? (
                    <Image src={`/images/${logo.file}`} alt={duplicate ? "" : logo.name} width={132} height={56} />
                  ) : <span className="client-logo-cloud-name">{logo.name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

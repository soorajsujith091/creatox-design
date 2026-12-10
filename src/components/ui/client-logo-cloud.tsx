"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const logos = [
  { name: "Grand Malabar Expo", file: "client-logo-grand-malabar-expo-2025.png" },
  { name: "Dubai Corporate Games", file: "client-logo-dcg-runner.png" },
  { name: "Best Western Plus", file: "client-logo-best-western-plus.png" },
  { name: "Fathima Hospital", file: "client-logo-fathima-hospital.png" },
  { name: "KVN Farm Rich", file: "client-logo-kvn-farm-rich.png" },
  { name: "Secura Green Smart", file: "client-logo-secura-green-smart.png" },
  { name: "Fizzy", file: "client-logo-fizzy.png" },
  { name: "Nile Food Products", file: "client-logo-nile-food-products.png" },
];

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
                <li key={logo.file}>
                  <Image src={`/images/${logo.file}`} alt={duplicate ? "" : logo.name} width={132} height={56} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

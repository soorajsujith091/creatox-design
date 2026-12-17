"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const logos: { name: string; file?: string; sunitha?: boolean }[] = [
  { name: "Sunitha Furniture", sunitha: true },
  { name: "Amana Toyota", file: "client-logo-amana-toyota.png" },
  { name: "Kamath Ceramics", file: "KAMATH-2.png" },
  { name: "Fathima Hospital", file: "client-logo-fathima-hospital.png" },
  { name: "Bodhis Salon", file: "client-logo-bodhys.png" },
  { name: "Nile Food Products", file: "client-logo-nile-food-products.png" },
  { name: "Fizzy Ice Creams", file: "client-logo-fizzy.png" },
  { name: "Sheetal Refrigeration", file: "client-logo-sheetal-refrigeration.png" },
  { name: "Grand Benale", file: "client-logo-grand-benale.png" },
  { name: "Green Trail Holidays", file: "WhatsApp-Image-2026-04-28-at-3.55.06-PM.jpeg" },
  { name: "Secura GreenSmart LLP", file: "client-logo-secura-green-smart.png" },
  { name: "Best Western Plus", file: "client-logo-best-western-plus.png" },
  { name: "Dubai Corporate Games", file: "client-logo-dcg-runner.png" },
  { name: "KVN Farm Rich", file: "client-logo-kvn-farm-rich.png" },
  { name: "Best Western Premier", file: "client-logo-bwp-premier.png" },
  { name: "Misty Lounge" },
  { name: "Pack N Fresh" },
  { name: "Humble Jo", file: "client-logo-humble-jo.png" },
  { name: "Canice", file: "client-logo-can-ice.png" },
  { name: "Desham Brings", file: "client-logo-desham-brings.jpg" },
  { name: "Hudayriyat Corporate Games" },
  { name: "Edusia", file: "client-logo-edusia-foreign-studies.png" },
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

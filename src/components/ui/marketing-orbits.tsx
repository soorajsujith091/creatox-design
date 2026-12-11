import type { CSSProperties } from "react";
import { BarChart3, Globe, Megaphone, Search, Target, Users } from "lucide-react";

const cards = [
  { label: "Social media", Icon: Users },
  { label: "Paid campaigns", Icon: Target },
  { label: "Search visibility", Icon: Search },
  { label: "Advertising", Icon: Megaphone },
  { label: "Influencer & PR", Icon: Globe },
  { label: "Performance", Icon: BarChart3 },
];

export function MarketingOrbits() {
  return (
    <div className="marketing-orbits">
      <div className="marketing-orbits-core">
        <BarChart3 />
      </div>
      <div className="marketing-orbits-tilt">
        <div className="marketing-orbits-ring" />
        <div className="marketing-orbits-spin">
          {cards.map(({ label, Icon }, index) => (
            <div
              key={label}
              className="marketing-orbits-card"
              style={{ "--card-angle": `${index * 60}deg` } as CSSProperties}
            >
              <Icon />
              <span>{label}</span>
              <div className="marketing-orbits-metric" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

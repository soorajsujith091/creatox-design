import type { CSSProperties } from "react";
import { TrendingUp } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import {
  SiFacebook, SiGoogle, SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole,
  SiInstagram, SiMeta, SiPinterest, SiYoutube,
} from "react-icons/si";

const rings = [
  [SiGoogleads, SiInstagram, SiGoogleanalytics],
  [SiMeta, SiYoutube, SiGooglesearchconsole],
  [FaLinkedin, SiGoogle, SiFacebook, SiPinterest],
];

export function MarketingOrbits() {
  return (
    <div className="marketing-orbits">
      <div className="marketing-orbits-center"><TrendingUp aria-hidden="true" /></div>
      {rings.map((icons, ringIndex) => (
        <div
          className="marketing-orbits-ring"
          key={ringIndex}
          style={{
            "--ring-size": `${36 + ringIndex * 26}%`,
            "--ring-duration": `${24 + ringIndex * 9}s`,
            "--ring-direction": ringIndex % 2 ? "reverse" : "normal",
            "--icon-direction": ringIndex % 2 ? "normal" : "reverse",
          } as CSSProperties}
        >
          {icons.map((Icon, iconIndex) => {
            const angle = (iconIndex / icons.length) * Math.PI * 2 + ringIndex * .7;
            return (
              <span
                key={iconIndex}
                className="marketing-orbits-marker"
                style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
              >
                <span className="marketing-orbits-icon"><Icon aria-hidden="true" /></span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

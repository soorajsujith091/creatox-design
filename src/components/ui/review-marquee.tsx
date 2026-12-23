"use client";

import { Children, type ReactNode } from "react";
import "./review-marquee.css";

export function ReviewMarquee({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);
  if (cards.length < 2) return <div className="cx-google-review-grid">{cards}</div>;

  const columns = Array.from({ length: Math.min(4, cards.length) }, (_, index) =>
    cards.map((_, offset) => cards[(index + offset) % cards.length])
  );

  return <div className="review-marquee">
    <div className="review-marquee-stage" aria-hidden="true" ref={node => { if (node) node.inert = true; }}>
      <div className="review-marquee-tilt">
        {columns.map((column, index) => <div className="review-marquee-column" key={index}>
          <div className="review-marquee-track">
            {[0, 1, 2].map(copy => <div className="review-marquee-group" key={copy}>{column}</div>)}
          </div>
        </div>)}
      </div>
    </div>
    <div className="cx-google-review-grid review-marquee-readable">{cards}</div>
  </div>;
}

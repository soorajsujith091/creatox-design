"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import "./google-reviews.css";
import { ReviewMarquee } from "@/components/ui/review-marquee";

type Review = {
  name: string;
  rating: number;
  relativePublishTimeDescription?: string;
  text?: { text: string };
  authorAttribution: { displayName: string; uri?: string };
  googleMapsUri?: string;
};
type Place = {
  rating?: number;
  userRatingCount?: number;
  reviews?: Review[];
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string };
};

const googleLink = "https://www.google.com/search?q=creatox+designs&gs_ssp=eJzj4tVP1zc0zLLIqcw1szQ3YLRSNagwTko0MTZMSbO0SE1OMjY0tDKoMEoxNzE2NjJKNDQwSDM3s_TiTy5KTSzJr1BISS3OTM8rBgC8GhSg";

const publishedFeedback = [
  { name: "Vivek P", summary: "Praised the WooCommerce website, helpful service, product mockups and turnaround." },
  { name: "Best Western Premier M Four Hotel Dubai", summary: "Appreciated the cohesive branding and visually appealing, easy-to-use website." },
  { name: "Nathan R. Calloway", summary: "Highlighted professional execution, planning and flexibility across projects." },
  { name: "Aanand Tuttu", summary: "Complimented the brand identity and social media strategy for improving online visibility." },
  { name: "Raina D'souza", summary: "Recommended the team for creative ideas and supportive collaboration." },
];
export function GoogleReviews() {
  const section = useRef<HTMLElement>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!section.current) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      fetch("/api/google-reviews/", { signal: controller.signal }).then(res => res.json()).then(setPlace).catch(() => {});
    }, { rootMargin: "200px" });
    observer.observe(section.current);
    return () => { observer.disconnect(); controller.abort(); };
  }, []);
  const link = place?.googleMapsLinks?.reviewsUri || place?.googleMapsUri || googleLink;
  return (
    <section ref={section} className="cx-google-reviews" aria-labelledby="google-reviews-title">
      <motion.div initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>
        <div className="cx-google-review-heading">
          <div>
            <p className="cx-google-wordmark" aria-label="Google"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span> <small>Reviews</small></p>
            <h2 id="google-reviews-title">Good work. Real feedback.</h2>
            <p>Discover what people say about their experience with Creatox Designs on Google.</p>
          </div>
          <a className="cx-google-review-button" href={link} target="_blank" rel="noopener noreferrer">Read Google reviews <ArrowUpRight size={18} /></a>
        </div>
        {typeof place?.rating === "number" && <div className="cx-google-rating"><strong>{place.rating.toFixed(1)}</strong><Star fill="currentColor" aria-hidden="true" /> <span>out of 5 · {place.userRatingCount?.toLocaleString()} ratings on Google Maps</span></div>}
        {place?.reviews?.length ? <ReviewMarquee>{place.reviews.map(review => <article key={review.name}>
          <header><span className="cx-google-avatar" aria-hidden="true">{review.authorAttribution.displayName.charAt(0)}</span><div><a href={review.authorAttribution.uri || link} target="_blank" rel="noopener noreferrer">{review.authorAttribution.displayName}</a><small>{review.relativePublishTimeDescription}</small></div></header>
          <div className="cx-google-stars" aria-label={review.rating + " out of 5 stars"}>{Array.from({length: 5}, (_, index) => <Star key={index} size={16} fill={index < review.rating ? "currentColor" : "none"} aria-hidden="true" />)}</div>
          <p>{review.text?.text}</p>
          <a href={review.googleMapsUri || link} target="_blank" rel="noopener noreferrer">View on Google Maps <ArrowUpRight size={14} /></a>
        </article>)}</ReviewMarquee> : <><p className="cx-google-feedback-source">Client feedback published on the Creatox website</p><ReviewMarquee>{publishedFeedback.map(feedback => <article key={feedback.name}><header><span className="cx-google-avatar" aria-hidden="true">{feedback.name.charAt(0)}</span><div><strong>{feedback.name}</strong><small>Client feedback summary</small></div></header><p>{feedback.summary}</p><a href="https://creatoxdesigns.com/" target="_blank" rel="noopener noreferrer">Published feedback <ArrowUpRight size={14} /></a></article>)}</ReviewMarquee></>}
        {place?.googleMapsLinks?.writeAReviewUri && <a className="cx-google-write" href={place.googleMapsLinks.writeAReviewUri} target="_blank" rel="noopener noreferrer">Write a review <ArrowUpRight size={16}/></a>}
      </motion.div>
    </section>
  );
}

"use client";

/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import DiagonalMarqueeCarousel from "@/components/ui/great-ui-diagonal-marquee-carousel";
// Feature the six campaign artworks in the middle of the three visible rows.
const cards = [
  { id: "sunitha-furniture", title: "Sunitha Furniture", url: "/images/works/SELECTED%20CREATOX%20WORK3.jpeg" },
  { id: "humble-jo-3", title: "Humble Jo brand mockup", url: "/images/works/humble-jo-mock-file-03.jpg.jpeg" },
  { id: "canice", title: "Canice branding", url: "/images/poster-2.jpg" },
  { id: "fizzy-cover", title: "Fizzy Ice Creams packaging", url: "/images/fizzy-ice-cream-black-currant.jpg" },
  { id: "misty-brand", title: "Misty Lounge branding", url: "/images/misty-lounge-business-card.webp" },
  { id: "nile-brand", title: "Nile Food Products", url: "/images/nile-food-products-cover.jpg" },
  { id: "kamath", title: "Kamath Ceramics", url: "/images/kamath-ceramics-cover.png" },
  { id: "edusia", title: "Edusia campaign", url: "/images/edusia-cover.webp" },
  { id: "best-western", title: "Best Western Plus", url: "/images/best-western-plus-showcase.webp" },
  { id: "grand-benale", title: "Grand Benale", url: "/images/grand-benale-exterior-cover.jpg" },
  { id: "sheetal", title: "Sheetal Refrigeration campaign", url: "/images/sheetal-refrigeration-chill.jpg" },
  { id: "desham", title: "Desham Brings", url: "/images/desham-brings-cover.webp" },
  { id: "secura", title: "Secura Greensmart", url: "/images/secura-greensmart-solar-cover.jpg" },
  { id: "dubai-games", title: "Dubai Corporate Games", url: "/images/dubai-corporate-games-cover.jpg" },
  { id: "green-trail", title: "Green Trail Holidays", url: "/images/green-trail-holidays-europe.jpg" },
  { id: "grand-expo", title: "Grand Malabar Expo branding", url: "/images/grand-expo-full-branding.jpg" },
  { id: "pink-papilio", title: "Pink Papilio packaging", url: "/images/pink-papilio-box-pink.jpg" },
  { id: "humble-chocolate", title: "Humble Jo chocolate packaging", url: "/images/humble-jo-chocolate-bar.jpg" },
  { id: "fizzy-display", title: "Fizzy Ice Creams display", url: "/images/fizzy-ice-creams-display.jpg" },
  { id: "nile-billboard", title: "Nile billboard", url: "/images/nile-billboard.jpg" },
  { id: "edusia-billboard", title: "Edusia billboard", url: "/images/edusia-billboard.jpg" },
  { id: "best-western-brochure", title: "Best Western Plus brochure", url: "/images/best-western-plus-hotel-brochure.jpg" },
  { id: "misty-web", title: "Misty Lounge website", url: "/images/misty-lounge-website.jpg" },
  { id: "kamath-showroom", title: "Kamath Ceramics showroom", url: "/images/kamath-ceramics-showroom-building.jpg" },
  { id: "grand-expo-launch", title: "Grand Malabar Expo launch", url: "/images/grand-expo-concept-launch.jpg" },
  { id: "malabar-jalolsavam", title: "Malabar Jalolsavam campaign", url: "/images/malabar-jalolsavam-5m-views.jpg" },
  { id: "artboard-1", title: "Creatox creative artwork 1", url: "/images/works/Artboard-1-1.png" },
  { id: "amana-toyota", title: "Amana Toyota", url: "/images/works/SELECTED%20CREATOX%20WORK1.jpeg" },
  { id: "artboard-2", title: "Creatox creative artwork 2", url: "/images/works/Artboard-2.png" },
  { id: "desham-web", title: "Desham Brings website", url: "/images/desham-brings-website.jpg" },
  { id: "dubai-games-web", title: "Dubai Corporate Games website", url: "/images/dubai-corporate-games-laptop-hero.jpg" },
  { id: "bodhis-salon", title: "Bodhis Salon", url: "/images/works/SELECTED%20CREATOX%20WORK2.jpeg" },
  { id: "humble-jo-2", title: "Humble Jo packaging mockup", url: "/images/works/humble-jo-mock-file-02.jpg-1.png" },
  { id: "fathima-hospital", title: "Fathima Hospital", url: "/images/works/SELECTED%20CREATOX%20WORK4.jpeg" },
  { id: "humble-packaging", title: "Humble Jo packaging boxes", url: "/images/humble-jo-packaging-boxes.jpg" },
  { id: "best-western-premier", title: "Best Western Premier website", url: "/images/best-western-premier-website.jpg" },
  { id: "nile-grid", title: "Nile social media campaign", url: "/images/nile-social-media-grid.jpg" },
  { id: "pink-guidelines", title: "Pink Papilio brand guidelines", url: "/images/pink-papilio-brand-guidelines.jpg" },
  { id: "fizzy-menu", title: "Fizzy Ice Creams menu", url: "/images/fizzy-ice-creams-menu.jpg" },
  { id: "green-trail-rajasthan", title: "Green Trail Rajasthan campaign", url: "/images/green-trail-holidays-rajasthan.jpg" },
  { id: "secura-power", title: "Secura power campaign", url: "/images/secura-greensmart-powercut.jpg" },
  { id: "grand-benale-room", title: "Grand Benale hospitality", url: "/images/grand-benale-room.jpg" },
  { id: "edusia-web", title: "Edusia website", url: "/images/edusia-website-laptop.jpg" },
  { id: "best-western-keycard", title: "Best Western Plus keycard", url: "/images/best-western-plus-keycard.jpg" },
  { id: "malabar-social", title: "Malabar Jalolsavam social campaign", url: "/images/malabar-jalolsavam-social.jpg" },
  { id: "misty-letterhead", title: "Misty Lounge stationery", url: "/images/misty-lounge-letterhead.webp" },
  { id: "kamath-bathroom", title: "Kamath bathroom campaign", url: "/images/kamath-ceramics-bathroom-luxury.jpg" },
  { id: "sheetal-diwali", title: "Sheetal festive campaign", url: "/images/sheetal-refrigeration-diwali.jpg" },
  { id: "fizzy-social", title: "Fizzy Ice Creams social media", url: "/images/fizzy-ice-creams-social-media.jpg" },
  { id: "desham-brochure", title: "Desham Brings brochure", url: "/images/desham-brings-brochure.jpg" },
  { id: "grand-expo-web", title: "Grand Malabar Expo website", url: "/images/grand-expo-website-laptop.jpg" },
  { id: "nile-shelf", title: "Nile product posters", url: "/images/nile-posters-shelf.jpg" },
  { id: "pink-white", title: "Pink Papilio white packaging", url: "/images/pink-papilio-box-white.jpg" },
  { id: "humble-website", title: "Humble Jo website", url: "/images/humble-jo-website.webp" },
  { id: "edusia-social", title: "Edusia social media", url: "/images/edusia-instagram-cards.jpg" },
  { id: "secura-subsidy", title: "Secura solar campaign", url: "/images/secura-greensmart-subsidy-cover.jpg" },
  { id: "dubai-games-banner", title: "Dubai Corporate Games basketball", url: "/images/dubai-corporate-games-basketball-banner.jpg" },
  { id: "best-western-mobile", title: "Best Western Plus mobile design", url: "/images/best-western-plus-mobile-mockup.jpg" },
  { id: "kamath-tiles", title: "Kamath Ceramics tile campaign", url: "/images/kamath-ceramics-tiles-reflection.jpg" },
  { id: "grand-expo-posters", title: "Grand Malabar Expo posters", url: "/images/grand-expo-poster-series.jpg" },
];

export function ProjectImageMarquee() {
  return (
    <section className="project-image-marquee" aria-labelledby="project-images-heading">
      <header className="project-image-marquee-header site-gutter">
        <div>
          <p className="project-image-marquee-label"><PageText field="cb88e92b4_1" section="Project Image Marquee" label="Text">{"/ THE CREATIVE MIX"}</PageText></p>
          <h2 id="project-images-heading"><PageText field="cb88e92b4_2" section="Project Image Marquee" label="Heading">{"A different angle on our work."}</PageText></h2>
        </div>
      </header>
      <DiagonalMarqueeCarousel
        cards={cards}
        angle={-18}
        baseSpeed={240}
        className="h-[480px] bg-[#080608] md:h-[680px]"
        cardClassName="h-[140px] w-[180px] rounded-xl md:h-[260px] md:w-[360px]"
        fadeClassName="from-[#080608] dark:from-[#080608]"
      />
    </section>
  );
}

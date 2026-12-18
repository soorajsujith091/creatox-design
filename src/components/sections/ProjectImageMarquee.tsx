"use client";

/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import DiagonalMarqueeCarousel from "@/components/ui/great-ui-diagonal-marquee-carousel";
const cards = [
  { id: "amana-toyota", title: "Amana Toyota", url: "/images/works/SELECTED%20CREATOX%20WORK1.jpeg" },
  { id: "bodhis-salon", title: "Bodhis Salon", url: "/images/works/SELECTED%20CREATOX%20WORK2.jpeg" },
  { id: "sunitha-furniture", title: "Sunitha Furniture", url: "/images/works/SELECTED%20CREATOX%20WORK3.jpeg" },
  { id: "fathima-hospital", title: "Fathima Hospital", url: "/images/works/SELECTED%20CREATOX%20WORK4.jpeg" },
  { id: "artboard-1", title: "Creatox creative artwork 1", url: "/images/works/Artboard-1-1.png" },
  { id: "artboard-2", title: "Creatox creative artwork 2", url: "/images/works/Artboard-2.png" },
  { id: "humble-jo-2", title: "Humble Jo packaging mockup", url: "/images/works/humble-jo-mock-file-02.jpg-1.png" },
  { id: "humble-jo-3", title: "Humble Jo brand mockup", url: "/images/works/humble-jo-mock-file-03.jpg.jpeg" },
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
        cardClassName="h-[180px] w-[240px] rounded-xl md:h-[260px] md:w-[360px]"
        fadeClassName="from-[#080608] dark:from-[#080608]"
      />
    </section>
  );
}

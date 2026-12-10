/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import { CardDeal } from "@/components/ui/card-deal";
import { Reveal } from "./interactions";
import "./story-circles.css";

export function StoryCircles() {
  return <section id="about-story" className="ip-section story-circles" aria-labelledby="story-circles-heading">

    <CardDeal
      className="story-circles-deal"
      tint="#bd1020"
      length={2.15}
      aspect={.66}
      curl={85}
      footroom={.25}
      footer={
        <div className="story-circles-metrics">
          <dl className="story-circles-stats">
            {[
              { value: "2000+", label: "Projects delivered" },
              { value: "7+", label: "Years of experience" },
              { value: "28+", label: "Professionals" },
            ].map(stat => (
              <div key={stat.label}>
                <dt><PageText field="86adfab19_14" section="story circles" label="Text">{stat.label}</PageText></dt>
                <dd><PageText field="86adfab19_15" section="story circles" label="Text">{stat.value}</PageText></dd>
              </div>
            ))}
          </dl>
        </div>
      }
      cards={[
        {
          label: "Our mission",
          content: (
            <article className="story-circle story-circle-mission">
              <span><PageText field="86adfab19_8" section="story circles" label="Text">{"01 / PURPOSE"}</PageText></span>
              <h3><PageText field="86adfab19_9" section="story circles" label="Heading">{"Our mission"}</PageText></h3>
              <p><PageText field="86adfab19_10" section="story circles" label="Text">{"Help businesses build exceptional brands and achieve their marketing goals through a professional, collaborative team."}</PageText></p>
            </article>
          ),
        },
        {
          label: "Our vision",
          content: (
            <article className="story-circle story-circle-vision">
              <span><PageText field="86adfab19_11" section="story circles" label="Text">{"02 / AMBITION"}</PageText></span>
              <h3><PageText field="86adfab19_12" section="story circles" label="Heading">{"Our vision"}</PageText></h3>
              <p><PageText field="86adfab19_13" section="story circles" label="Text">{"Support client growth through effective cost management, stronger revenue and customer satisfaction."}</PageText></p>
            </article>
          ),
        },
      ]}
    >
      <div className="story-circles-top"><Reveal><span className="story-circles-label"><PageText field="86adfab19_1" section="story circles" label="Text">{"/ OUR STORY"}</PageText></span><h2 id="story-circles-heading"><PageText field="86adfab19_2" section="story circles" label="Heading">{"More than"}</PageText><br /><span><PageText field="86adfab19_3" section="story circles" label="Text">{"visibility."}</PageText></span><br /><em><PageText field="86adfab19_4" section="story circles" label="Text">{"A voice."}</PageText></em></h2></Reveal><Reveal delay={.12} className="story-circles-intro"><h3><PageText field="86adfab19_5" section="story circles" label="Heading">{"Who we are"}</PageText></h3><p><PageText field="86adfab19_6" section="story circles" label="Text">{"We began as storytellers, strategists and dreamers, turning ideas into impact and strategies into growth. Every campaign brings together insights, creativity and a clear purpose."}</PageText></p><p><PageText field="86adfab19_7" section="story circles" label="Text">{"Today, we are a digital agency helping businesses build immersive, engaging experiences and lasting connections."}</PageText></p></Reveal></div>
    </CardDeal>
  </section>;
}

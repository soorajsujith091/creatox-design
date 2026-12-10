import { AppWindow, Boxes, Braces, CircuitBoard, Layers3, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { Reveal } from "@/components/inner/interactions";
import "./block-feature.css";

const aiExamples: Record<string, { title: string; description: string }> = {
  "web-and-mobile-apps": {
    title: "AI assistants for apps",
    description: "Help users find answers in approved help content or complete tasks through a guided assistant.",
  },
  "e-commerce-development": {
    title: "AI product discovery",
    description: "Help shoppers find relevant products with natural-language search grounded in your catalog.",
  },
  "custom-software-development": {
    title: "AI document processing",
    description: "Extract structured information from documents and flag uncertain fields for someone to review.",
  },
  "crm-solutions": {
    title: "AI support for sales teams",
    description: "Summarise conversation history and draft follow-ups that your team can review before sending.",
  },
  "erp-business-automation": {
    title: "AI-assisted operations",
    description: "Flag unusual inventory movements or extract purchase order details for an operations team to verify.",
  },
  "api-integration": {
    title: "AI model integration",
    description: "Connect model APIs to existing workflows with output validation, timeouts and an agreed fallback.",
  },
};

const visuals = [
  { Icon: Boxes, style: "grid" },
  { Icon: AppWindow, style: "interface" },
  { Icon: Sparkles, style: "orbit" },
  { Icon: Braces, style: "code" },
  { Icon: Workflow, style: "workflow" },
  { Icon: ShieldCheck, style: "review" },
];

export function BlockFeature({ service }: { service: InnerService }) {
  const aiExample = aiExamples[service.slug];
  const cards = [
    ...service.offerings.slice(0, 2),
    aiExample,
    ...service.offerings.slice(2),
    {
      title: "AI with human review",
      description: "Define which data the model can access, test outputs against real examples and keep people in control of important decisions.",
    },
  ].filter(Boolean);

  return (
    <div className="block-feature">
      {cards.map((card, index) => {
        const { Icon, style } = visuals[index % visuals.length];

        return (
          <Reveal key={card.title} delay={(index % 3) * .07}>
            <article className="block-feature-card">
              <div className={`block-feature-art block-feature-art-${style}`} aria-hidden="true">
                <div className="block-feature-illustration">
                  {style === "workflow" && <Layers3 className="block-feature-side-icon" />}
                  <Icon className="block-feature-icon" />
                  {style === "workflow" && <CircuitBoard className="block-feature-side-icon" />}
                </div>
              </div>
              <div className="block-feature-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

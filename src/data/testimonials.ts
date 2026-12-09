import testimonialsData from "@/data/website/testimonials.json";

export interface Testimonial {
  id: number;
  title: string;
  videoUrl: string;
}

export const testimonials: Testimonial[] = testimonialsData as Testimonial[];

import paintingImg from "@/assets/service-painting.jpg";
import commercialImg from "@/assets/service-commercial.jpg";
import flooringImg from "@/assets/service-flooring.jpg";
import kitchenImg from "@/assets/service-kitchen.jpg";
import outdoorImg from "@/assets/service-outdoor.jpg";

export interface ServiceData {
  slug: string;
  title: string;
  shortDesc: string;
  image: string;
  description: string;
  benefits: string[];
}

export const services: ServiceData[] = [
  {
    slug: "painting",
    title: "Interior & Exterior Painting",
    shortDesc: "Professional painting services to refresh and protect your property with premium finishes.",
    image: paintingImg,
    description: "Our expert painters deliver flawless results for both interior and exterior projects. From accent walls to full home repaints, we use premium paints and meticulous preparation to ensure long-lasting, beautiful finishes that transform your space.",
    benefits: ["Premium quality paints and materials", "Thorough surface preparation", "Clean, precise edges and lines", "Color consultation available", "Interior and exterior expertise", "Long-lasting, durable finishes"],
  },
  {
    slug: "commercial",
    title: "Commercial Projects",
    shortDesc: "Full-scale commercial construction and renovation for offices, retail, and industrial spaces.",
    image: commercialImg,
    description: "We bring the same attention to detail and quality craftsmanship to commercial projects. From office buildouts to retail renovations, our team handles projects of all sizes with professionalism and efficiency, minimizing disruption to your business.",
    benefits: ["Minimal business disruption", "Licensed and insured team", "On-time project delivery", "Budget-conscious planning", "Code compliance expertise", "Scalable for any project size"],
  },
  {
    slug: "flooring",
    title: "Flooring",
    shortDesc: "Expert flooring installation including hardwood, tile, laminate, and luxury vinyl.",
    image: flooringImg,
    description: "Transform your home with stunning new floors. We install hardwood, tile, laminate, luxury vinyl plank, and more. Our precision installation ensures beautiful results that stand the test of time, adding value and comfort to your home.",
    benefits: ["Wide material selection", "Expert subfloor preparation", "Precision installation", "Seamless transitions between rooms", "Durable and long-lasting results", "Free in-home estimates"],
  },
  {
    slug: "kitchen",
    title: "Kitchen Renovation",
    shortDesc: "Complete kitchen transformations from cabinets and countertops to full layout redesigns.",
    image: kitchenImg,
    description: "The kitchen is the heart of your home, and we treat it that way. From cabinet refacing to complete gut renovations, we create functional, beautiful kitchens tailored to your lifestyle. Our team handles every detail — plumbing, electrical, cabinetry, countertops, and finishes.",
    benefits: ["Custom design consultations", "Quality cabinetry and countertops", "Complete project management", "Plumbing and electrical coordination", "Modern and functional layouts", "Increased home value"],
  },
  {
    slug: "outdoor",
    title: "Outdoor Spaces",
    shortDesc: "Beautiful outdoor living areas including patios, decks, pergolas, and outdoor kitchens.",
    image: outdoorImg,
    description: "Extend your living space outdoors with custom patios, decks, pergolas, outdoor kitchens, and more. We design and build outdoor areas that are perfect for entertaining, relaxing, and enjoying nature — built to withstand the elements and look stunning year-round.",
    benefits: ["Custom design for your yard", "Weather-resistant materials", "Outdoor kitchens and fireplaces", "Decks, patios, and pergolas", "Landscape integration", "Year-round enjoyment"],
  },
];

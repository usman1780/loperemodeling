import Layout from "@/components/Layout";
import { CheckCircle } from "lucide-react";

const values = [
  { title: "Quality Craftsmanship", desc: "Every project reflects our commitment to excellence and attention to detail." },
  { title: "Customer First", desc: "Your satisfaction drives everything we do, from the first consultation to the final walkthrough." },
  { title: "Integrity", desc: "Honest pricing, transparent timelines, and reliable communication throughout your project." },
  { title: "Innovation", desc: "We stay current with industry trends and techniques to deliver modern, lasting solutions." },
];

const About = () => (
  <Layout>
    <section className="section-padding bg-primary">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About Us</h1>
        <p className="text-primary-foreground/70 text-lg">Building trust, one project at a time.</p>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Lopez Remodeling LLC was founded with a simple mission: to deliver exceptional construction and remodeling services that exceed expectations. What started as a small family operation has grown into a trusted name in the industry.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With years of hands-on experience, our team brings expertise, creativity, and dedication to every project — whether it's a kitchen renovation, commercial buildout, or a fresh coat of paint.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To transform homes and businesses through quality craftsmanship, innovative design, and unmatched customer service. We believe every space has potential, and we're here to unlock it.
            </p>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4 mt-8">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted remodeling company in our community — known for quality, reliability, and results that speak for themselves.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <div key={i} className="bg-card rounded-lg p-6 flex gap-4 items-start shadow-sm">
              <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;

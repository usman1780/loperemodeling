import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

const Services = () => (
  <Layout>
    <section className="section-padding bg-primary">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Services</h1>
        <p className="text-primary-foreground/70 text-lg">Comprehensive construction and remodeling solutions tailored to your needs.</p>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map(s => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group flex flex-col sm:flex-row gap-5 bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border">
              <div className="sm:w-48 flex-shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5 flex flex-col justify-center">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-2">{s.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{s.shortDesc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-secondary">Learn More <ArrowRight className="w-3 h-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;

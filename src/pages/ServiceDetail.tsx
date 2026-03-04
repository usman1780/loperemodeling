import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { services } from "@/data/services";
import { CheckCircle, ArrowLeft } from "lucide-react";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <Layout>
        <div className="section-padding text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Link to="/services" className="text-secondary hover:underline">Back to Services</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground">{service.title}</h1>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-secondary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">About This Service</h2>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
            <div className="bg-muted rounded-lg p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Benefits</h3>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-primary rounded-lg p-8 text-center">
            <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-3">Ready to Get Started?</h3>
            <p className="text-primary-foreground/70 text-sm mb-6">Contact us today for a free consultation and estimate.</p>
            <Link to="/contact" className="bg-secondary text-secondary-foreground px-8 py-3 rounded font-medium text-sm hover:opacity-90 transition-opacity">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;

import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Star, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { services } from "@/data/services";
import heroBg from "@/assets/hero-bg.jpg";
import portfolio1 from "@/assets/1.jpg";
import portfolio2 from "@/assets/8.jpg";
import portfolio3 from "@/assets/3.jpg";
import portfolio4 from "@/assets/12.jpg";
import { useState } from "react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";


const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email"),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const testimonials = [
  { name: "Sarah M.", text: "Lopez Remodeling transformed our outdated kitchen into a modern masterpiece. Professional, on time, and within budget!", rating: 5 },
  { name: "James T.", text: "The team did an incredible job with our flooring. The hardwood looks absolutely stunning. Highly recommend!", rating: 5 },
  { name: "Maria L.", text: "From start to finish, the painting project was handled with care. Our house looks brand new. Thank you!", rating: 5 },
];

const Index = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach(i => { fieldErrors[i.path[0] as string] = i.message; });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    toast({ title: "Message Sent!", description: "We'll get back to you shortly." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <img src={heroBg} alt="Construction project" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Building Dreams,<br />Remodeling Spaces
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 font-body">
            Quality construction and remodeling services in Seaford for your home and business. Trusted craftsmanship since day one.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-secondary text-secondary-foreground px-8 py-3 rounded font-medium hover:opacity-90 transition-opacity text-sm">
              Get a Free Quote
            </Link>
            <Link to="/services" className="border border-primary-foreground/30 text-primary-foreground px-8 py-3 rounded font-medium hover:bg-primary-foreground/10 transition-colors text-sm">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">About Lopez Remodeling</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            At Lopez Remodeling LLC, we bring passion and precision to every project. With years of experience in construction and remodeling,
            our team delivers outstanding results — on time and on budget. From small updates to full-scale renovations, we treat every job with the care it deserves.
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-secondary hover:underline">
            Learn More About Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.shortDesc}</p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-secondary">View Details <ArrowRight className="w-3 h-3" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[portfolio1, portfolio2, portfolio3, portfolio4].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg aspect-[4/3]">
                <img
                  src={img}
                  alt={`Project ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
            >
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground text-center mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/10">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-primary-foreground/80 italic leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-sm font-medium text-primary-foreground">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-padding bg-muted">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input placeholder="Your Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input type="email" placeholder="Email Address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </div>
              <input placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
              <div>
                <textarea placeholder="Your Message *" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary resize-none" />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded font-medium text-sm hover:opacity-90 transition-opacity">Send Message</button>
            </form>
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4">Contact Details</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-secondary" /> (555) 123-4567</div>
                  <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-secondary" /> info@lopezremodeling.com</div>
                  <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-secondary" /> 123 Main Street, City, ST 00000</div>
                </div>
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">Business Hours</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
                  <p>Saturday: 9:00 AM – 3:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

import { useState } from "react";
import Layout from "@/components/Layout";
import { Phone, Mail, MapPin } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email"),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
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

  const inputClass = "w-full px-4 py-3 rounded bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary";

  return (
    <Layout>
      <section className="section-padding bg-primary">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Contact Us</h1>
          <p className="text-primary-foreground/70 text-lg">Let's discuss your next project. Reach out for a free estimate.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <div>
                <input placeholder="Your Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input type="email" placeholder="Email Address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </div>
              <input placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} />
              <div>
                <textarea placeholder="Your Message *" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded font-medium text-sm hover:opacity-90 transition-opacity">Send Message</button>
            </form>

            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Get In Touch</h2>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-secondary" /> +1 302-212-9310</div>
                  <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-secondary" /> lopez89remodeling@hotmail.com</div>
                  <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-secondary" /> 25661 Eldert Street Seaford, DE 19973
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">Business Hours</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
                  <p>Saturday: 9:00 AM – 3:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
              {/* Google Map Embed */}
              <div className="rounded-lg overflow-hidden border border-border aspect-video">
                <iframe
                  title="Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3116.5808342004852!2d-75.58699218856313!3d38.63552297166348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b8f1036786799d%3A0xc2635b15124a642a!2s25661%20Eldert%20St%2C%20Seaford%2C%20DE%2019973%2C%20USA!5e0!3m2!1sen!2s!4v1772651480398!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Contact;

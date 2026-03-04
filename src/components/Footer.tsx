import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.png"

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-12 md:py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          {/* <h3 className="font-heading text-2xl font-bold mb-4">Lopez Remodeling <span className="text-secondary text-sm font-normal">LLC</span></h3> */}
          <img 
          src={logoImg}
          className="h-20 w-30 "
          />
          <p className="text-primary-foreground/70 text-sm leading-relaxed">Transforming spaces with quality craftsmanship and attention to detail. Your trusted partner for construction and remodeling.</p>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[{n:"Home",p:"/"},{n:"Services",p:"/services"},{n:"Portfolio",p:"/portfolio"},{n:"Contact Us",p:"/contact"}].map(l => (
              <Link key={l.p} to={l.p} className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">{l.n}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact Info</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-secondary" /> +1 302-212-9310</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-secondary" /> lopez89remodeling@hotmail.com</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" /> 25661 Eldert Street Seaford, DE 19973</div>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Lopez Remodeling LLC. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

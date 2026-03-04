import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logoImg from "@/assets/logo.png"

const services = [
  { name: "Interior & Exterior Painting", path: "/services/painting" },
  { name: "Commercial Projects", path: "/services/commercial" },
  { name: "Flooring", path: "/services/flooring" },
  { name: "Kitchen Renovation", path: "/services/kitchen" },
  { name: "Outdoor Spaces", path: "/services/outdoor" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4 py-2">
        <Link to="/" className="font-heading text-xl md:text-2xl font-bold text-primary-foreground tracking-wide">
          <img 
          src={logoImg}
          className="h-[120px] w-[150px] "
          />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive("/") ? "text-secondary" : "text-primary-foreground/80 hover:text-primary-foreground"}`}>Home</Link>

          <div className="relative group">
            <button className={`flex items-center gap-1 text-sm font-medium transition-colors ${location.pathname.startsWith("/services") ? "text-secondary" : "text-primary-foreground/80 hover:text-primary-foreground"}`}>
              Services <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-background border border-border rounded-md shadow-lg min-w-[220px] py-2">
                <Link to="/services" className="block px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors">All Services</Link>
                {services.map(s => (
                  <Link key={s.path} to={s.path} className="block px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors">{s.name}</Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/portfolio" className={`text-sm font-medium transition-colors ${isActive("/portfolio") ? "text-secondary" : "text-primary-foreground/80 hover:text-primary-foreground"}`}>Portfolio</Link>
          <Link to="/contact" className="text-sm font-medium bg-secondary text-secondary-foreground px-5 py-2 rounded hover:opacity-90 transition-opacity">Contact Us</Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-primary-foreground">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10 pb-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-primary-foreground text-sm">Home</Link>
          <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full px-6 py-3 text-primary-foreground text-sm">
            Services <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
          </button>
          {servicesOpen && (
            <div className="pl-4">
              <Link to="/services" onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-primary-foreground/70 text-sm">All Services</Link>
              {services.map(s => (
                <Link key={s.path} to={s.path} onClick={() => setMobileOpen(false)} className="block px-6 py-2 text-primary-foreground/70 text-sm">{s.name}</Link>
              ))}
            </div>
          )}
          <Link to="/portfolio" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-primary-foreground text-sm">Portfolio</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-primary-foreground text-sm">Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

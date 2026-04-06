import { Link } from "react-router-dom";
import { Bike, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                <Bike className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold gradient-text">Snap Rides</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Own the Road, Rent the Road. Premium bike rentals in Ranchi with doorstep delivery and 24/7 support.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold mb-4 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { to: "/bikes", label: "Browse Bikes" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
                { to: "/booking-status", label: "Track Booking" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold mb-4 text-foreground">Our Hubs</h4>
            <div className="flex flex-col gap-2.5">
              {["Lalpur, Ranchi", "Kanke Road, Ranchi", "Ranchi Station", "Main Road, Ranchi", "Doranda, Ranchi"].map((loc) => (
                <div key={loc} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  {loc}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold mb-4 text-foreground">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-3.5 h-3.5 text-primary" />
                +91 98765 43210
              </a>
              <a href="mailto:hello@snaprides.in" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-3.5 h-3.5 text-primary" />
                hello@snaprides.in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 Snap Rides. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

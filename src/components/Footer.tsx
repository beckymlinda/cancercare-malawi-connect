import { Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpeg";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container py-10">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-hero-gradient">
              <span className="text-sm font-extrabold text-primary-foreground">M</span>
            </div>
            <span className="font-display text-sm font-bold">MuniWaCancer</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your compass for cancer care in Malawi — a beacon of hope for comprehensive cancer care.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/centers" className="hover:text-foreground">Find Services</Link>
            <Link to="/learn" className="hover:text-foreground">Learning Resources</Link>
            <Link to="/projects" className="hover:text-foreground">Our Projects</Link>
            <Link to="/about" className="hover:text-foreground">About Us</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Need Help?</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href="tel:+2651755555" className="flex items-center gap-2 hover:text-foreground">
              <Phone className="h-3.5 w-3.5" /> +265 1 755 555
            </a>
            <a href="tel:+2651874333" className="flex items-center gap-2 hover:text-foreground">
              <Phone className="h-3.5 w-3.5" /> +265 1 874 333
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <a href="mailto:info@muniwacancer.org" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <Mail className="h-3.5 w-3.5" /> info@muniwacancer.org
          </a>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
        © 2026 MuniWaCancer. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

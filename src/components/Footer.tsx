import { Heart, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container py-10">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-hero-gradient">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-sm font-bold">CancerCare Malawi</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Helping every Malawian find cancer screening and treatment near them.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/centers" className="hover:text-foreground">Find Centers</Link>
            <Link to="/learn" className="hover:text-foreground">Learn About Cancer</Link>
            <Link to="/events" className="hover:text-foreground">Outreach Events</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Emergency</h4>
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
          <a href="mailto:info@cancercaremalawi.org" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <Mail className="h-3.5 w-3.5" /> info@cancercaremalawi.org
          </a>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
        © 2026 CancerCare Malawi. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

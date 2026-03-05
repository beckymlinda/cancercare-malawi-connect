import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Heart, LogIn, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { to: "/centers", label: "FIND SERVICES" },
  { to: "/learn", label: "WHAT IS CANCER" },
  { to: "/events", label: "OUTREACH" },
  { to: "/about", label: "ABOUT" },
];

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-card shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-lg font-extrabold text-foreground tracking-tight">CancerCare</span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-primary">Malawi</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                location.pathname === l.to
                  ? "text-primary"
                  : "text-foreground/70 hover:text-primary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link to={isAuthenticated ? (user?.role === "admin" ? "/admin" : "/patient") : "/login"}>
            <Button size="sm" variant="ghost" className="hidden gap-1.5 text-xs font-semibold uppercase sm:flex">
              <LogIn className="h-3.5 w-3.5" />
              {isAuthenticated ? "Dashboard" : "Login"}
            </Button>
          </Link>
          <a href="tel:+2651755555">
            <Button size="sm" className="hidden gap-1.5 rounded-full bg-destructive px-5 text-xs font-bold uppercase text-destructive-foreground hover:bg-destructive/90 sm:flex">
              <Phone className="h-3.5 w-3.5" />
              Emergency
            </Button>
          </a>
          <Link to="/about">
            <Button size="sm" className="hidden gap-1.5 rounded-full bg-primary px-5 text-xs font-bold uppercase text-primary-foreground hover:bg-primary/90 lg:flex">
              <Heart className="h-3.5 w-3.5" />
              Donate
            </Button>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="border-t bg-card px-4 pb-4 pt-2 lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                location.pathname === l.to
                  ? "bg-accent text-primary"
                  : "text-foreground/70"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <a href="tel:+2651755555">
              <Button variant="destructive" className="w-full gap-2 rounded-full font-bold uppercase">
                <Phone className="h-4 w-4" /> Emergency
              </Button>
            </a>
            <Link to="/about" onClick={() => setOpen(false)}>
              <Button className="w-full gap-2 rounded-full font-bold uppercase">
                <Heart className="h-4 w-4" /> Donate
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

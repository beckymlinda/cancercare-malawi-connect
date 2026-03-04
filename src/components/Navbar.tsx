import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Heart, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/centers", label: "Find Centers" },
  { to: "/learn", label: "Learn" },
  { to: "/events", label: "Outreach" },
];

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-hero-gradient">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-base font-bold text-foreground">CancerCare</span>
            <span className="block text-[10px] font-medium text-muted-foreground">Malawi</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                location.pathname === l.to
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to={isAuthenticated ? (user?.role === "admin" ? "/admin" : "/patient") : "/login"}>
            <Button size="sm" variant="ghost" className="hidden gap-1.5 sm:flex">
              <LogIn className="h-3.5 w-3.5" />
              {isAuthenticated ? "Dashboard" : "Login"}
            </Button>
          </Link>
          <a href="tel:+2651755555">
            <Button size="sm" variant="destructive" className="hidden gap-1.5 sm:flex">
              <Phone className="h-3.5 w-3.5" />
              Emergency
            </Button>
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t bg-card px-4 pb-4 pt-2 md:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-3 text-base font-medium ${
                location.pathname === l.to
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:+2651755555" className="mt-2 block">
            <Button variant="destructive" className="w-full gap-2">
              <Phone className="h-4 w-4" /> Emergency Help
            </Button>
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

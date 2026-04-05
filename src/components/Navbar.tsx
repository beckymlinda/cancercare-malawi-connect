import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.jpeg";
import { Menu, X, Heart, LogIn, ChevronDown, Phone, Mail, MessageCircle, HelpCircle, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-card shadow-sm">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logo} alt="MuniwaCancer logo" className="h-10 w-10 rounded-full object-cover" />
            <div className="leading-tight">
              <span className="font-display text-lg font-extrabold text-foreground tracking-tight text-gradient">MuniWaCancer</span>
              <span className="block text-[10px] font-medium text-muted-foreground tracking-wide">Your compass for cancer care in Malawi</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {/* Find Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className={`flex items-center gap-1 px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                isActive("/centers") ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}>
                FIND SERVICES <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link to="/screening">Screening</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/histopathology">Histopathology</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/treatment">Treatment</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/services">Our Services</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/support">Find Support</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/learn"
              className={`px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                isActive("/learn") ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              RESOURCES
            </Link>

            <Link
              to="/projects"
              className={`px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                isActive("/projects") ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              OUR PROJECTS
            </Link>

            <Link
              to="/blog"
              className={`px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                isActive("/blog") ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              BLOG
            </Link>

            <Link
              to="/about"
              className={`px-4 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                isActive("/about") ? "text-primary" : "text-foreground/70 hover:text-primary"
              }`}
            >
              ABOUT US
            </Link>

            {/* Support Us Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-4 py-2 text-[13px] font-semibold uppercase tracking-wide text-foreground/70 hover:text-primary transition-colors">
                SUPPORT US <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/donate" className="flex items-center gap-2">
                    <Heart className="h-3.5 w-3.5" /> Donate
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/volunteer" className="flex items-center gap-2">
                    <HandHeart className="h-3.5 w-3.5" /> Volunteer
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setHelpOpen(true)}
              className="hidden gap-1.5 text-xs font-semibold uppercase sm:flex rounded-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Need Help
            </Button>
            <Link to={isAuthenticated ? (user?.role === "admin" ? "/admin" : "/patient") : "/login"}>
              <Button size="sm" variant="ghost" className="hidden gap-1.5 text-xs font-semibold uppercase sm:flex glow-hover">
                <LogIn className="h-3.5 w-3.5" />
                {isAuthenticated ? "Dashboard" : "Login"}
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
            <Link to="/centers" onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${isActive("/centers") ? "bg-accent text-primary" : "text-foreground/70"}`}>
              FIND SERVICES
            </Link>
            <Link to="/learn" onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${isActive("/learn") ? "bg-accent text-primary" : "text-foreground/70"}`}>
              RESOURCES
            </Link>
            <Link to="/projects" onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${isActive("/projects") ? "bg-accent text-primary" : "text-foreground/70"}`}>
              OUR PROJECTS
            </Link>
            <Link to="/blog" onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${isActive("/blog") ? "bg-accent text-primary" : "text-foreground/70"}`}>
              BLOG
            </Link>
            <Link to="/about" onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${isActive("/about") ? "bg-accent text-primary" : "text-foreground/70"}`}>
              ABOUT US
            </Link>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/donate" onClick={() => setOpen(false)}>
                <Button className="w-full gap-2 rounded-full font-bold uppercase">
                  <Heart className="h-4 w-4" /> Donate
                </Button>
              </Link>
              <Link to="/volunteer" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full gap-2 rounded-full font-bold uppercase">
                  <HandHeart className="h-4 w-4" /> Volunteer
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => { setOpen(false); setHelpOpen(true); }}
                className="w-full gap-2 rounded-full font-bold uppercase border-destructive text-destructive"
              >
                <HelpCircle className="h-4 w-4" /> Need Help
              </Button>
            </div>
          </nav>
        )}
      </header>

      {/* Need Help Modal */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-center">Need Help?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground text-center">
            If you or someone you know needs guidance on cancer care, reach out to us through any of these channels.
          </p>
          <div className="mt-4 space-y-3">
            <a href="tel:+2651755555" className="flex items-center gap-3 rounded-lg border bg-card p-4 hover:bg-muted transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Call Us</p>
                <p className="text-xs text-muted-foreground">+265 1 755 555</p>
              </div>
            </a>
            <a href="mailto:info@muniwacancer.org" className="flex items-center gap-3 rounded-lg border bg-card p-4 hover:bg-muted transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Email Us</p>
                <p className="text-xs text-muted-foreground">info@muniwacancer.org</p>
              </div>
            </a>
            <a href="https://wa.me/265999999999?text=Hello%2C%20I%20need%20help%20with%20cancer%20care%20information" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg border bg-card p-4 hover:bg-muted transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10">
                <MessageCircle className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                <p className="text-xs text-muted-foreground">Chat with us on WhatsApp</p>
              </div>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;

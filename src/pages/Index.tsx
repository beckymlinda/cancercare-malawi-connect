import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Stethoscope, BookOpen, Calendar, ChevronRight, ChevronLeft, Heart, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cancerCenters } from "@/data/centers";
import CenterCard from "@/components/CenterCard";
import EmergencyBanner from "@/components/EmergencyBanner";
import slider1 from "@/assets/slider-1.jpg";
import slider2 from "@/assets/slider-2.jpg";
import slider3 from "@/assets/slider-3.jpg";
import communityAwareness from "@/assets/community-awareness.jpg";
import hopeFamily from "@/assets/hope-family.jpg";
import hsaVisit from "@/assets/hsa-visit.jpg";

const slides = [
  { image: slider1, title: "Find Cancer Screening Near You", desc: "Malawi's trusted platform to locate cancer care centers and access life-saving screening." },
  { image: slider2, title: "Mobile Clinics Reaching Every Village", desc: "Our outreach teams bring cancer screening to rural communities across Malawi." },
  { image: slider3, title: "Join the Fight Against Cancer", desc: "Volunteer with community health workers and help save lives through early detection." },
];

const stats = [
  { label: "Cancer Centers", value: "19" },
  { label: "Regions Covered", value: "3" },
  { label: "Services Available", value: "7" },
];

const quickActions = [
  { icon: MapPin, label: "Find Nearest Center", desc: "Locate screening near you", to: "/centers" },
  { icon: Stethoscope, label: "Cancer Types", desc: "Learn about different cancers", to: "/learn" },
  { icon: Calendar, label: "Outreach Events", desc: "Mobile screening schedules", to: "/events" },
  { icon: BookOpen, label: "Cancer Education", desc: "Signs, myths & facts", to: "/learn" },
];

const Index = () => {
  const [search, setSearch] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => setCurrentSlide((s) => (s + 1) % slides.length), []);
  const prevSlide = () => setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const filteredCenters = search.trim()
    ? cancerCenters.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.district.toLowerCase().includes(search.toLowerCase()) ||
          c.region.toLowerCase().includes(search.toLowerCase())
      )
    : cancerCenters.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Slider */}
      <section className="relative h-[480px] overflow-hidden sm:h-[540px]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === currentSlide ? 1 : 0 }}
          >
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
          </div>
        ))}

        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {slides[currentSlide].title}
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            {slides[currentSlide].desc}
          </p>

          <div className="mx-auto mt-8 flex max-w-lg gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by district, city, or center..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 bg-card pl-9 text-base shadow-lg"
              />
            </div>
            <Link to="/centers">
              <Button size="lg" className="h-12 bg-card text-foreground shadow-lg hover:bg-muted">
                <MapPin className="mr-1.5 h-4 w-4" /> Find
              </Button>
            </Link>
          </div>

          {/* Donate & Volunteer */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg">
              <Heart className="h-4 w-4" /> Donate Now
            </Button>
            <Button size="lg" variant="outline" className="gap-2 border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 shadow-lg">
              <HandHeart className="h-4 w-4" /> Volunteer
            </Button>
          </div>

          <div className="mt-6 flex justify-center gap-6 sm:gap-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur hover:bg-black/50">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={nextSlide} className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur hover:bg-black/50">
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-6 bg-white" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="container -mt-8 relative z-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickActions.map((a) => (
            <Link
              key={a.label}
              to={a.to}
              className="group flex flex-col items-center gap-2 rounded-lg border bg-card p-4 shadow-card transition-all hover:shadow-card-hover sm:p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <a.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="text-center font-display text-sm font-semibold">{a.label}</h3>
              <p className="hidden text-center text-xs text-muted-foreground sm:block">{a.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Emergency */}
      <section className="container mt-8">
        <EmergencyBanner />
      </section>

      {/* Centers Preview */}
      <section className="container py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold sm:text-2xl">
            {search.trim() ? "Search Results" : "Featured Centers"}
          </h2>
          <Link to="/centers" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        {filteredCenters.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCenters.map((c) => (
              <CenterCard key={c.id} center={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-muted/50 p-8 text-center">
            <p className="text-muted-foreground">No centers found for "{search}". Try a different search term.</p>
          </div>
        )}
      </section>

      {/* Community Impact */}
      <section className="py-12">
        <div className="container">
          <h2 className="mb-6 text-center font-display text-xl font-bold sm:text-2xl">Our Community Impact</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={communityAwareness} alt="Community cancer awareness walk" className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">Awareness Campaigns</h3>
                <p className="mt-1 text-xs text-muted-foreground">Community volunteers spreading cancer awareness across Malawi.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={hsaVisit} alt="Health surveillance assistant visiting community" className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">HSA Home Visits</h3>
                <p className="mt-1 text-xs text-muted-foreground">Health workers bringing cancer care directly to families.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={hopeFamily} alt="Family supported through cancer journey" className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">Stories of Hope</h3>
                <p className="mt-1 text-xs text-muted-foreground">Families finding strength and hope through early detection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent/50 py-12">
        <div className="container text-center">
          <h2 className="font-display text-xl font-bold sm:text-2xl">Early Detection Saves Lives</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Cancer screening can detect cancer early when treatment is most effective. Find a screening center near you today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/centers">
              <Button size="lg" className="gap-2 bg-hero-gradient text-primary-foreground">
                <MapPin className="h-4 w-4" /> Find Nearest Center
              </Button>
            </Link>
            <Link to="/learn">
              <Button size="lg" variant="outline" className="gap-2">
                <BookOpen className="h-4 w-4" /> Learn About Cancer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Stethoscope, BookOpen, Calendar, ArrowRight, Phone, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cancerCenters } from "@/data/centers";
import CenterCard from "@/components/CenterCard";
import EmergencyBanner from "@/components/EmergencyBanner";
import heroBg from "@/assets/hero-bg.jpg";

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
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="container relative py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">
              Find Cancer Screening & Treatment Near You
            </h1>
            <p className="mt-4 text-base text-primary-foreground/80 sm:text-lg">
              Malawi's trusted platform to locate cancer care centers, connect with specialists, and access life-saving screening.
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

            <div className="mt-8 flex justify-center gap-6 sm:gap-10">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-2xl font-extrabold text-primary-foreground">{s.value}</div>
                  <div className="text-xs text-primary-foreground/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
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

import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Stethoscope, BookOpen, ChevronRight, ChevronLeft, Newspaper, Users, Building2, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cancerCenters } from "@/data/centers";
import CenterCard from "@/components/CenterCard";
import MalawiMap from "@/components/MalawiMap";
import slider3 from "@/assets/slider-3.jpg";
import communityAwareness from "@/assets/community-awareness.jpg";
import hopeFamily from "@/assets/hope-family.jpg";
import hsaVisit from "@/assets/hsa-visit.jpg";

const slides = [
  { type: "map" as const, title: "Explore Cancer Services Across Malawi", desc: "Click on any location to discover available cancer care centres near you." },
  { type: "image" as const, image: slider3, title: "Your Compass for Cancer Care", desc: "MuniWaCancer — a beacon of hope for comprehensive cancer care in Malawi." },
];

const stats = [
  { label: "Institutions Listed", value: "19" },
  { label: "Regions Covered", value: "3" },
  { label: "Services Available", value: "7" },
];

const quickActions = [
  { icon: MapPin, label: "Find Services", desc: "Locate screening near you", to: "/centers" },
  { icon: Stethoscope, label: "Cancer Types", desc: "Learn about different cancers", to: "/learn" },
  { icon: Brain, label: "Psychosocial Support", desc: "Mental health & counselling", to: "/centers?type=psychosocial" },
  { icon: BookOpen, label: "Resources", desc: "Education, news & campaigns", to: "/learn" },
];

const communityOrgs = [
  { name: "Partners In Health (PIH)", desc: "Delivering comprehensive cancer care and treatment support across Malawi.", type: "International NGO" },
  { name: "Médecins Sans Frontières (MSF)", desc: "Providing emergency medical aid including cancer screening in underserved areas.", type: "International NGO" },
  { name: "ThinkPink Malawi", desc: "Raising breast cancer awareness and supporting early detection campaigns.", type: "Foundation" },
  { name: "Cancer Survivors Quest", desc: "Empowering cancer survivors through peer support and advocacy programmes.", type: "Charity" },
  { name: "WOCACA", desc: "Women's Coalition Against Cancer — fighting gender disparities in cancer care.", type: "Coalition" },
];

const newsUpdates = [
  { title: "Mobile Screening Reaches 5,000 in Mangochi", date: "Feb 2026", excerpt: "Our partnership with local HSAs brought cervical cancer screening to 12 villages." },
  { title: "New Palliative Care Services in Northern Region", date: "Jan 2026", excerpt: "Three district hospitals now offer pain management and counselling for cancer patients." },
  { title: "MuniWaCancer Platform Launch", date: "Dec 2025", excerpt: "Malawi's first digital cancer services directory goes live, mapping 19 institutions." },
];

const Index = () => {
  const [search, setSearch] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => setCurrentSlide((s) => (s + 1) % slides.length), []);
  const prevSlide = () => setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const filteredCenters = search.trim()
    ? cancerCenters.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.district.toLowerCase().includes(search.toLowerCase()) ||
          c.region.toLowerCase().includes(search.toLowerCase())
      )
    : cancerCenters.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Slider */}
      <section className="relative h-[520px] overflow-hidden sm:h-[580px]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === currentSlide ? 1 : 0, pointerEvents: i === currentSlide ? "auto" : "none" }}
          >
            {slide.type === "map" ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.15)] to-[hsl(var(--accent)/0.1)]" />
                <div className="container relative z-10 flex h-full items-center gap-8">
                  {/* Left: Text */}
                  <div className="flex-1 text-left">
                    <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                      {slide.title}
                    </h1>
                    <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
                      {slide.desc}
                    </p>
                    <div className="mt-6 flex max-w-md gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Search by district or centre..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="h-11 pl-9 text-sm shadow-md border-border bg-card"
                        />
                      </div>
                      <Link to="/centers">
                        <Button size="lg" className="h-11 shadow-md">
                          <MapPin className="mr-1.5 h-4 w-4" /> Find
                        </Button>
                      </Link>
                    </div>
                    <div className="mt-6 flex gap-6">
                      {stats.map((s) => (
                        <div key={s.label} className="text-center">
                          <div className="font-display text-xl font-extrabold text-primary">{s.value}</div>
                          <div className="text-[10px] text-muted-foreground">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Right: Map */}
                  <div className="hidden flex-1 sm:block">
                    <MalawiMap />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
                  <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
                    {slide.desc}
                  </p>
                  <div className="mx-auto mt-8 flex max-w-lg gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search by district, city, or centre..."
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
                        <div className="font-display text-2xl font-extrabold text-white">{s.value}</div>
                        <div className="text-xs text-white/70">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}

        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-2 text-foreground backdrop-blur hover:bg-black/30">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={nextSlide} className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-2 text-foreground backdrop-blur hover:bg-black/30">
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-6 bg-primary" : "w-2 bg-primary/30"}`}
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

      {/* Featured Institutions */}
      <section className="container py-12">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {search.trim() ? "Search Results" : "Featured Cancer Care Centers"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {search.trim() 
              ? `Found ${filteredCenters.length} institution${filteredCenters.length !== 1 ? 's' : ''} matching "${search}"`
              : "Discover trusted institutions providing comprehensive cancer care across Malawi"
            }
          </p>
        </div>
        {filteredCenters.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCenters.map((c) => (
              <CenterCard key={c.id} center={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-muted/50 p-8 text-center">
            <p className="text-muted-foreground">No institutions found for "{search}". Try a different search term.</p>
          </div>
        )}
        {!search.trim() && (
          <div className="mt-8 text-center">
            <Link to="/centers">
              <Button variant="outline" size="lg" className="gap-2 rounded-full">
                <MapPin className="h-4 w-4" /> Explore All Centers
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Community Organizations */}
      <section className="bg-muted/30 py-12">
        <div className="container">
          <h2 className="mb-2 text-center font-display text-xl font-bold sm:text-2xl">
            <Users className="mr-2 inline-block h-5 w-5 text-primary" />
            Community Organizations
          </h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">Charities, foundations & partners supporting cancer care in Malawi</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {communityOrgs.map((org) => (
              <div key={org.name} className="rounded-lg border bg-card p-5 shadow-card">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Building2 className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold">{org.name}</h3>
                    <span className="text-[10px] font-semibold text-primary">{org.type}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{org.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-12">
        <div className="container">
          <h2 className="mb-6 text-center font-display text-xl font-bold sm:text-2xl">Our Community Impact</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={communityAwareness} alt="Community cancer awareness walk" className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">Awareness Campaigns</h3>
                <p className="mt-1 text-xs text-muted-foreground">Community volunteers spreading cancer awareness across Malawi.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={hsaVisit} alt="Health surveillance assistant visiting community" className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">HSA Home Visits</h3>
                <p className="mt-1 text-xs text-muted-foreground">Health workers bringing cancer care directly to families.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border shadow-card">
              <img src={hopeFamily} alt="Family supported through cancer journey" className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-4">
                <h3 className="font-display text-sm font-bold">Stories of Hope</h3>
                <p className="mt-1 text-xs text-muted-foreground">Families finding strength and hope through early detection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="bg-muted/30 py-12">
        <div className="container">
          <h2 className="mb-6 text-center font-display text-xl font-bold sm:text-2xl">
            <Newspaper className="mr-2 inline-block h-5 w-5 text-primary" />
            News & Updates
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {newsUpdates.map((news) => (
              <div key={news.title} className="rounded-lg border bg-card p-5 shadow-card">
                <span className="text-[11px] font-semibold text-primary">{news.date}</span>
                <h3 className="mt-1 font-display text-sm font-bold">{news.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{news.excerpt}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/blog">
              <Button variant="outline" className="gap-2 rounded-full">
                Read More Stories <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent/50 py-12">
        <div className="container text-center">
          <h2 className="font-display text-xl font-bold sm:text-2xl">Early Detection Saves Lives</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Cancer screening can detect cancer early when treatment is most effective. Find a screening centre near you today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/centers">
              <Button size="lg" className="gap-2">
                <MapPin className="h-4 w-4" /> Find Nearest Centre
              </Button>
            </Link>
            <Link to="/learn">
              <Button size="lg" variant="outline" className="gap-2">
                <BookOpen className="h-4 w-4" /> Learning Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

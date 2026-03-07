import { Calendar, MapPin, Clock, Users, Trophy, Megaphone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import eventsOutreach from "@/assets/events-outreach.jpg";
import eventsMobileClinic from "@/assets/events-mobile-clinic.jpg";

const achievements = [
  { icon: Users, label: "5,000+ Women Screened", desc: "Through mobile clinics in Mangochi district" },
  { icon: Trophy, label: "19 Institutions Mapped", desc: "Across all three regions of Malawi" },
  { icon: Megaphone, label: "8,000+ People Reached", desc: "Via youth-led awareness campaigns in Zomba" },
  { icon: Stethoscope, label: "3 New Palliative Centres", desc: "Expanded to Northern Region hospitals" },
];

const projects = [
  {
    id: "1",
    title: "Free Cervical Cancer Screening",
    location: "Lilongwe Community Ground, Area 25",
    date: "March 15, 2026",
    time: "8:00 AM – 3:00 PM",
    organizer: "Malawi National Cancer Centre",
    type: "Outreach",
    services: ["Cervical Screening (VIA)", "Breast Examination", "Health Education"],
  },
  {
    id: "2",
    title: "Breast Cancer Awareness & Screening",
    location: "Blantyre Civic Centre",
    date: "March 22, 2026",
    time: "9:00 AM – 4:00 PM",
    organizer: "International Blantyre Cancer Centre",
    type: "Outreach",
    services: ["Breast Screening", "Mammography", "Counselling"],
  },
  {
    id: "3",
    title: "Rural Cancer Screening Outreach",
    location: "Mangochi District – Monkey Bay Trading Centre",
    date: "April 5, 2026",
    time: "7:30 AM – 2:00 PM",
    organizer: "Queen Elizabeth Central Hospital",
    type: "Outreach",
    services: ["Cervical Screening", "Prostate Screening", "Referral"],
  },
  {
    id: "4",
    title: "Digital Platform Training for HSAs",
    location: "Mzuzu Central Hospital",
    date: "April 12, 2026",
    time: "8:00 AM – 1:00 PM",
    organizer: "MuniWaCancer Team",
    type: "Project",
    services: ["HSA Training", "Digital Literacy", "Platform Onboarding"],
  },
];

const ProjectsPage = () => (
  <div className="container py-8">
    {/* Hero Banner */}
    <div className="relative mb-8 overflow-hidden rounded-xl">
      <img src={eventsOutreach} alt="Cancer awareness outreach event" className="h-48 w-full object-cover sm:h-64" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
          <Trophy className="h-6 w-6" />
          Our Projects & Achievements
        </h1>
        <p className="mt-1 text-sm text-white/80">
          Outreach programmes, community projects, and milestones
        </p>
      </div>
    </div>

    {/* Achievements */}
    <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {achievements.map((a) => (
        <div key={a.label} className="rounded-lg border bg-card p-5 shadow-card text-center">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <a.icon className="h-5 w-5 text-accent-foreground" />
          </div>
          <h3 className="font-display text-sm font-bold">{a.label}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{a.desc}</p>
        </div>
      ))}
    </div>

    {/* Projects & Events */}
    <h2 className="mb-4 font-display text-xl font-bold">Upcoming Events & Projects</h2>
    <div className="space-y-4">
      {projects.map((project) => (
        <div key={project.id} className="rounded-lg border bg-card p-5 shadow-card transition-all hover:shadow-card-hover">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-[10px]">{project.type}</Badge>
              </div>
              <h3 className="font-display text-base font-bold">{project.title}</h3>
              <div className="mt-2 space-y-1.5">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" /> {project.location}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" /> {project.date}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-primary" /> {project.time}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-3.5 w-3.5 shrink-0 text-primary" /> {project.organizer}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.services.map((s) => (
                  <Badge key={s} variant="secondary" className="bg-accent text-accent-foreground text-xs">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
            <Button className="bg-hero-gradient text-primary-foreground sm:shrink-0">
              Register Interest
            </Button>
          </div>
        </div>
      ))}
    </div>

    {/* Mobile Clinic CTA */}
    <div className="mt-8 overflow-hidden rounded-lg border">
      <img src={eventsMobileClinic} alt="Mobile clinic reaching rural communities" className="h-48 w-full object-cover sm:h-56" />
      <div className="bg-accent/50 p-6 text-center">
        <h3 className="font-display text-base font-bold">Want to organise a screening event?</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact us to partner on mobile cancer screening outreach in your community.
        </p>
        <a href="mailto:info@muniwacancer.org">
          <Button variant="outline" className="mt-4">Contact Us</Button>
        </a>
      </div>
    </div>
  </div>
);

export default ProjectsPage;

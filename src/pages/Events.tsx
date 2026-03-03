import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import eventsOutreach from "@/assets/events-outreach.jpg";
import eventsMobileClinic from "@/assets/events-mobile-clinic.jpg";

const events = [
  {
    id: "1",
    title: "Free Cervical Cancer Screening",
    location: "Lilongwe Community Ground, Area 25",
    date: "March 15, 2026",
    time: "8:00 AM – 3:00 PM",
    organizer: "Malawi National Cancer Centre",
    services: ["Cervical Screening (VIA)", "Breast Examination", "Health Education"],
  },
  {
    id: "2",
    title: "Breast Cancer Awareness & Screening",
    location: "Blantyre Civic Centre",
    date: "March 22, 2026",
    time: "9:00 AM – 4:00 PM",
    organizer: "International Blantyre Cancer Centre",
    services: ["Breast Screening", "Mammography", "Counselling"],
  },
  {
    id: "3",
    title: "Rural Cancer Screening Outreach",
    location: "Mangochi District – Monkey Bay Trading Centre",
    date: "April 5, 2026",
    time: "7:30 AM – 2:00 PM",
    organizer: "Queen Elizabeth Central Hospital",
    services: ["Cervical Screening", "Prostate Screening", "Referral"],
  },
  {
    id: "4",
    title: "Men's Health & Prostate Cancer Day",
    location: "Mzuzu Stadium Grounds",
    date: "April 12, 2026",
    time: "8:00 AM – 1:00 PM",
    organizer: "Mzuzu Central Hospital",
    services: ["Prostate Screening", "PSA Testing", "Health Talk"],
  },
];

const EventsPage = () => (
  <div className="container py-8">
    {/* Hero Banner */}
    <div className="relative mb-8 overflow-hidden rounded-xl">
      <img src={eventsOutreach} alt="Cancer awareness outreach event" className="h-48 w-full object-cover sm:h-64" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
          <Calendar className="h-6 w-6" />
          Outreach & Screening Events
        </h1>
        <p className="mt-1 text-sm text-white/80">
          Upcoming mobile cancer screening events across Malawi
        </p>
      </div>
    </div>

    <div className="space-y-4">
      {events.map((event) => (
        <div key={event.id} className="rounded-lg border bg-card p-5 shadow-card transition-all hover:shadow-card-hover">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <h3 className="font-display text-base font-bold">{event.title}</h3>
              <div className="mt-2 space-y-1.5">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" /> {event.location}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" /> {event.date}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-primary" /> {event.time}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-3.5 w-3.5 shrink-0 text-primary" /> {event.organizer}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {event.services.map((s) => (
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
        <h3 className="font-display text-base font-bold">Want to organize a screening event?</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact us to partner on mobile cancer screening outreach in your community.
        </p>
        <a href="mailto:info@cancercaremalawi.org">
          <Button variant="outline" className="mt-4">
            Contact Us
          </Button>
        </a>
      </div>
    </div>
  </div>
);

export default EventsPage;

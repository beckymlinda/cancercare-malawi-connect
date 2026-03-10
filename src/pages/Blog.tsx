import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const stories = [
  {
    title: "From Diagnosis to Recovery: Chikondi's Journey",
    excerpt: "When Chikondi was diagnosed with cervical cancer at 34, she feared the worst. But early screening at Kamuzu Central Hospital changed everything. Today, she is cancer-free and advocates for regular check-ups in her community.",
    date: "February 2026",
    category: "Survivor Story",
    readTime: "4 min read",
    image: "hope-family.jpg",
    full: "Chikondi Banda, a mother of three from Lilongwe, noticed unusual symptoms in late 2024. Thanks to the Malawi Cancer Compass platform, she quickly located the nearest screening centre at Kamuzu Central Hospital. The early detection meant her cervical cancer was caught at Stage 1. After six months of treatment including surgery and follow-up care, Chikondi was declared cancer-free in August 2025. Today, she travels to rural communities sharing her story and encouraging women to get screened. 'I am alive because someone told me where to go,' she says. 'Now I tell everyone.'"
  },
  {
    title: "Mobile Clinics Reach 5,000 Women in Mangochi",
    excerpt: "Our outreach programme brought cervical cancer screening to remote villages in Mangochi district, identifying 47 cases early enough for successful treatment.",
    date: "January 2026",
    category: "Outreach Impact",
    readTime: "3 min read",
    image: "events-mobile-clinic.jpg",
    full: "In partnership with local health surveillance assistants, the Malawi Cancer Compass team coordinated a month-long mobile screening campaign across 12 villages in Mangochi. Over 5,000 women received free cervical cancer screening using VIA (Visual Inspection with Acetic Acid). Of the 47 positive cases identified, 43 received same-day cryotherapy treatment. The remaining four were referred to Queen Elizabeth Central Hospital in Blantyre for further care. Community health workers reported that the digital directory helped families understand exactly where to go and what costs to expect, reducing dropout rates by 60%."
  },
  {
    title: "How Digital Navigation Saved Blessings' Life",
    excerpt: "Blessings, a farmer in Mzuzu, used the Cancer Compass to find affordable diagnostic services after months of uncertainty. His prostate cancer was caught just in time.",
    date: "December 2025",
    category: "Survivor Story",
    readTime: "5 min read",
    image: "center-hospital.jpg",
    full: "Blessings Chirwa, 52, spent three months visiting different health facilities without a clear diagnosis. A friend showed him the Malawi Cancer Compass website, where he found that Mzuzu Central Hospital offered PSA testing. Within a week, he was diagnosed with early-stage prostate cancer. The platform's cost estimator helped his family plan financially for the treatment journey. After surgery at Kamuzu Central Hospital and regular follow-ups, Blessings is now in remission. 'Before the Compass, I was lost in the system,' he recalls. 'It showed me exactly where to go, step by step.'"
  },
  {
    title: "Youth Volunteers Transform Cancer Awareness in Zomba",
    excerpt: "A group of 30 university students from Chancellor College launched a grassroots cancer awareness campaign using materials from our platform, reaching over 8,000 people.",
    date: "November 2025",
    category: "Community",
    readTime: "3 min read",
    image: "community-awareness.jpg",
    full: "Inspired by the Malawi Cancer Compass mission, students from the University of Malawi's Chancellor College in Zomba organized weekend awareness drives across markets, churches, and community centres. Using printed materials and QR codes linking to the platform, they educated over 8,000 people about cancer warning signs and the importance of early screening. The campaign resulted in a 35% increase in screening appointments at Zomba Central Hospital. 'Young people can lead change,' said the group's coordinator. 'We just needed the right tools, and the Cancer Compass gave us that.'"
  },
  {
    title: "Breaking the Stigma: Martha's Breast Cancer Story",
    excerpt: "Martha's breast cancer diagnosis was met with fear and stigma from her community. Through psychosocial support services found on our platform, she found the strength to fight — and win.",
    date: "October 2025",
    category: "Survivor Story",
    readTime: "4 min read",
    image: "hsa-visit.jpg",
    full: "Martha Nkosi, 41, from Blantyre, discovered a lump in her breast but delayed seeking help due to community stigma around cancer. When she finally searched for help, the Malawi Cancer Compass connected her not only to Queen Elizabeth Central Hospital for treatment but also to a psychosocial support group. The emotional support she received helped her through chemotherapy and a mastectomy. Martha is now an ambassador for the platform, speaking openly about her journey. 'Cancer is not a death sentence,' she says. 'But silence can be.'"
  },
  {
    title: "Palliative Care Partnership Expands to Northern Region",
    excerpt: "A new partnership brings palliative care services to three district hospitals in the Northern Region, all now listed on the Cancer Compass platform.",
    date: "September 2025",
    category: "Partnership",
    readTime: "3 min read",
    image: "events-outreach.jpg",
    full: "The Malawi Cancer Compass team partnered with the Palliative Care Association of Malawi to expand services to Mzimba, Nkhata Bay, and Karonga district hospitals. These facilities now offer pain management, counselling, and end-of-life care for cancer patients. All services are mapped on the platform with clear directions, costs, and contact information. This expansion means that patients in the Northern Region no longer need to travel to Lilongwe or Blantyre for palliative support. 'Dignity in care should not depend on geography,' said the programme coordinator."
  },
];

const categoryColors: Record<string, string> = {
  "Survivor Story": "bg-primary/10 text-primary",
  "Outreach Impact": "bg-accent text-accent-foreground",
  "Community": "bg-secondary text-secondary-foreground",
  "Partnership": "bg-muted text-muted-foreground",
};

const Blog = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Stories of Hope</h1>
          <p className="mt-4 text-base text-primary-foreground/80">
            Real stories from the communities we serve — proof that early detection and digital navigation save lives.
          </p>
        </div>
      </section>

      {/* Stories */}
      <section className="container max-w-4xl py-12">
        <div className="space-y-6">
          {stories.map((story, i) => (
            <article key={i} className="rounded-lg border bg-card overflow-hidden shadow transition-shadow hover:shadow-lg">
              <img 
                src={`/assets/${story.image}`}
                alt={story.title}
                className="w-full h-64 object-contain bg-gray-50"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${categoryColors[story.category] || "bg-muted text-muted-foreground"}`}>
                    {story.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {story.date}
                  </span>
                  <span className="text-[11px] text-muted-foreground">· {story.readTime}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-foreground">{story.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {expanded === i ? story.full : story.excerpt}
                </p>
                <Button
                  variant="link"
                  className="mt-2 h-auto p-0 text-xs font-bold text-primary"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  {expanded === i ? "Show less" : "Read full story"} <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;

import { Heart, Users, Target, Globe, MapPin, BarChart3, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import teamFrank from "@/assets/team-frank.jpg";
import teamLusungu from "@/assets/team-lusungu.jpg";

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">About MuniWaCancer</h1>
          <p className="mt-3 text-sm text-primary-foreground/70 italic">
            MuniWaCancer — A beacon of hope for comprehensive cancer care
          </p>
          <p className="mt-4 text-base text-primary-foreground/80">
            Your compass for cancer care in Malawi
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="container max-w-3xl py-12">
        <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">Who We Are</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          We are a not-for-profit organisation dedicated to bridging gaps in cancer care by providing a digital platform that maps available services, guides patients through their care journey, educates communities on prevention, diagnosis and treatment, and connects stakeholders across Malawi and beyond.
        </p>
      </section>

      {/* Executive Summary */}
      <section className="bg-muted/30 py-12">
        <div className="container max-w-3xl">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">Our Mission</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Malawi's greatest asset is its people. However, the rising burden of Non-Communicable Diseases, particularly cancer, threatens to undermine the country's human capital and economic productivity. Patients — especially women — lose months of work, deplete family savings, and face catastrophic health expenditures due to a fragmented, opaque cancer care system.
            </p>
            <p>
              The <strong className="text-foreground">Malawi Cancer Compass</strong> proposes a bold, scalable solution: the nation's first comprehensive digital directory and navigation platform for cancer services. By mapping every screening centre, diagnostic lab, treatment facility, palliative care and psychosocial support provider, this platform transforms a confusing, costly patient journey into a clear, affordable pathway.
            </p>
            <p>
              This project directly prioritises improving the quality of life for the people of Malawi and industrialisation of Africa through digital health innovation. It places Malawi at the edge of a national digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Services We Provide */}
      <section className="container max-w-3xl py-12">
        <h2 className="mb-6 font-display text-xl font-bold text-foreground sm:text-2xl">What We Offer</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: MapPin, title: "Track Services Nearest to You", desc: "Find cancer screening, treatment, and support services closest to your location across all regions of Malawi." },
            { icon: BarChart3, title: "Compare Services", desc: "Compare facilities by services offered, costs, and proximity to make informed decisions about your care." },
            { icon: Compass, title: "Navigate Your Journey", desc: "Clear, step-by-step guidance through the cancer care pathway — from screening to treatment to support." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border bg-card p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <item.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="font-display text-sm font-bold">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Pillars */}
      <section className="bg-muted/30 py-12">
        <div className="container max-w-3xl">
          <h2 className="mb-6 font-display text-xl font-bold text-foreground sm:text-2xl">How We Make a Difference</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Target, title: "Navigate Care", desc: "We map every cancer service so patients find the right care at the right time." },
              { icon: Globe, title: "Digital Innovation", desc: "A mobile-first platform built for low-bandwidth environments across Malawi." },
              { icon: Heart, title: "Reduce Costs", desc: "Transparent cost estimates so families can plan without financial surprise." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border bg-card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                  <item.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <h3 className="font-display text-sm font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container max-w-3xl py-12">
        <h2 className="mb-6 font-display text-xl font-bold text-foreground sm:text-2xl">
          <Users className="mr-2 inline-block h-5 w-5 text-primary" />
          Our Team
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border bg-card p-6">
            <img src={teamFrank} alt="Frank Nkhwazi" className="mb-4 h-32 w-32 rounded-full object-cover mx-auto" />
            <h3 className="font-display text-base font-bold text-foreground text-center">Frank Nkhwazi</h3>
            <p className="text-xs font-semibold text-primary text-center">Project Lead</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Mr. Nkhwazi, a Co-founder of MuniwaCancer, is a globally certified cancer registrar and histotechnologist with extensive expertise in cancer diagnostics, surveillance, and research innovation. His professional background spans histopathology, cancer registration, and data-driven strategies that enhance diagnostic accuracy and inform national cancer control efforts. His leadership is driven by a mission to transform cancer care in Malawi through innovation, evidence, and measurable impact.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <img src={teamLusungu} alt="Lusungu Ali" className="mb-4 h-32 w-32 rounded-full object-cover mx-auto" />
            <h3 className="font-display text-base font-bold text-foreground text-center">Lusungu Ali</h3>
            <p className="text-xs font-semibold text-primary text-center">Principal Investigator</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Ms. Ali, also a Co-founder of MuniwaCancer, is a biomedical scientist and histotechnologist with over a decade of frontline experience in cancer diagnostics. Her career in histopathology has placed her at the critical juncture where laboratory science directly informs life-saving treatment decisions giving her deep insight into systemic challenges that contribute to late-stage cancer presentations in Malawi. Passionate about cancer control, she advocates for strengthened early detection systems, expanded screening programs, and equitable access to high-quality diagnostic services. She is particularly committed to leveraging digital and innovative technologies to expand diagnostic capacity and reduce disparities in cancer care.
            </p>
          </div>
        </div>

        {/* Additional Team Roles */}
        <div className="mt-8 space-y-6">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-display text-base font-bold text-foreground">Technical Development Team</h3>
            <p className="text-xs font-semibold text-primary mt-1">Ms. Rabecca Mlinda — Team Lead</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Ms. Rabecca Mlinda is a Malawian-based software engineer and team lead at Dawn Digital Hub. Her technical team is responsible for the technical systems development and programming of this project's digital platform. She brings substantial expertise in software development, systems design, and innovation, with a proven record of creating digital solutions for healthcare that effectively bridge technology and community needs. In this project, she will lead the design and development of the digital platform, ensuring that it is technically robust, user-friendly, and locally relevant. Her leadership will foster community ownership of the platform, strengthen Malawi's emerging technology ecosystem, and contribute to sustainable capacity-building and job creation.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-display text-base font-bold text-foreground">National Mapping & Data Team</h3>
            <p className="text-xs font-semibold text-primary mt-1">To be hired</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              A team of young Malawian data mappers and community liaison officers (youth hires) who will travel to all 28 districts to physically verify and digitally map cancer services, documenting the specific capabilities and costs of each facility.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-display text-base font-bold text-foreground">Ministry of Health Liaison</h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              The Department of Planning and Policy Development will be a key partner to ensure alignment with national strategy and long-term government adoption.
            </p>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="bg-primary py-12">
        <div className="container max-w-xl text-center text-primary-foreground">
          <Heart className="mx-auto mb-3 h-8 w-8" />
          <h2 className="font-display text-xl font-bold sm:text-2xl">Support Our Mission</h2>
          <p className="mt-2 text-sm text-primary-foreground/80">
            Your support helps us map more services, reach more communities, and save more lives through early detection.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/donate">
              <Button size="lg" className="rounded-full bg-card text-foreground font-bold hover:bg-card/90">
                Donate Now
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-bold">
                Volunteer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

import { Navigation, Users, Heart, GraduationCap, Calendar, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const services = [
  {
    icon: Navigation,
    title: "Online Cancer Navigation",
    description: "Get personalized guidance and support throughout your cancer journey. Our online navigation services help you understand treatment options, find the right healthcare providers, and navigate the complex healthcare system in Malawi.",
    features: [
      "Personalized treatment guidance",
      "Healthcare provider connections", 
      "Treatment pathway navigation",
      "Insurance and cost guidance"
    ]
  },
  {
    icon: MessageCircle,
    title: "Discussion Forums",
    description: "Connect with others on similar cancer journeys through our moderated discussion forums. Share experiences, ask questions, and find emotional support from a community that understands.",
    features: [
      "Peer support communities",
      "Expert-moderated discussions",
      "Topic-specific forums",
      "Anonymous participation options"
    ]
  },
  {
    icon: Heart,
    title: "Online Psychosocial Support",
    description: "Professional mental health and emotional support services available online. Access counseling, therapy sessions, and mental health resources from qualified professionals.",
    features: [
      "Online counseling sessions",
      "Mental health resources",
      "Support group coordination",
      "Crisis intervention support"
    ]
  },
  {
    icon: Users,
    title: "Cancer Patient and Survivor Support",
    description: "We provide financial and material support through Muniwacancer foundation. Get assistance with treatment costs, medical supplies, and basic needs during your cancer journey.",
    features: [
      "Financial assistance programs",
      "Medical supply support",
      "Transportation assistance",
      "Emergency relief funds"
    ]
  },
  {
    icon: GraduationCap,
    title: "Tailored Cancer Education",
    description: "Live and recorded cancer education sessions for registered members including patients, advocates, and healthcare providers. Learn from experts about cancer prevention, treatment, and survivorship.",
    features: [
      "Live educational webinars",
      "Recorded session library",
      "Expert-led workshops",
      "Certificate programs"
    ]
  },
  {
    icon: Calendar,
    title: "Cancer Events Organizing & Digital Promotion",
    description: "We organize events for cancer groups, coalitions, and institutions for awareness campaigns. We also provide digital promotion of awareness campaigns and events across our social media platforms.",
    features: [
      "Event planning and coordination",
      "Digital marketing campaigns",
      "Social media promotion",
      "Awareness campaign management"
    ]
  }
];

const ServicesPage = () => {
  return (
    <div className="container py-8">
      {/* Hero */}
      <div className="mb-12 flex flex-col items-center text-center">
        <img src={logo} alt="MuniwaCancer Services" className="mb-6 h-24 w-auto rounded-2xl object-contain sm:h-32" />
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Our Services
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Comprehensive cancer support services designed to guide, support, and empower patients, families, and communities throughout Malawi.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div key={index} className="group rounded-xl border bg-card p-6 shadow-card transition-all hover:shadow-card-hover">
              {/* Icon and Title */}
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Key Features
                </h4>
                <ul className="space-y-1">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          Get Support Today
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ready to access our services? Contact us to learn more about how we can support you or your loved ones through the cancer journey.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+2651755555"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Call +265 1 755 555
          </a>
          <a
            href="mailto:info@muniwacancer.org"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

import { useState } from "react";
import { Search, Phone, Mail, Globe, MapPin, Users, Heart, Brain, DollarSign, Home, Car, Utensils, Building, Shield, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const supportOrganizations = [
  {
    name: "Ministry of Health - Cancer Screening Program",
    type: "Government",
    cost: "Free",
    description: "National cancer screening program offering free cervical and breast cancer screening at public health facilities",
    services: ["Cervical Cancer Screening", "Breast Cancer Screening", "HPV Vaccination", "Community Outreach"],
    contact: {
      phone: "+265 1 777 888",
      website: "#",
      locations: "All district hospitals"
    },
    eligibility: "Women aged 25-49, high-risk individuals",
    categories: ["Screening", "Financial"]
  },
  {
    name: "Partners In Health (PIH)",
    type: "International NGO",
    cost: "Free",
    description: "Free cancer screening camps and mobile clinics in rural communities",
    services: ["Mobile Screening", "Community Outreach", "Health Education", "Early Detection Programs"],
    contact: {
      phone: "+265 999 123 456",
      website: "#",
      locations: "Lilongwe, Mzuzu, Zomba"
    },
    eligibility: "All community members",
    categories: ["Screening", "Practical", "Financial"]
  },
  {
    name: "ThinkPink Malawi",
    type: "Foundation",
    cost: "Free",
    description: "Free breast cancer screening and awareness campaigns for women",
    services: ["Breast Screening", "Self-Examination Training", "Awareness Workshops", "Support Groups"],
    contact: {
      phone: "+265 888 234 567",
      website: "https://web.facebook.com/@thinkpinkmw/",
      email: "thinkpinkmw@gmail.com",
      locations: "Blantyre, Lilongwe, Mzuzu"
    },
    eligibility: "Women 18+",
    categories: ["Screening", "Mental Health"]
  },
  {
    name: "Cancer Survivors Quest",
    type: "Charity",
    cost: "Varies by need",
    description: "Financial assistance for cancer patients unable to afford treatment",
    services: ["Treatment Cost Support", "Transportation Assistance", "Medication Fund", "Emergency Grants"],
    contact: {
      phone: "+265 777 888 999",
      website: "#",
      locations: "Lilongwe, Blantyre"
    },
    eligibility: "Confirmed cancer diagnosis, income verification",
    categories: ["Financial", "Practical"]
  },
  {
    name: "Breast Cancer Care Foundation",
    type: "Foundation",
    cost: "Free",
    description: "Free screenings, survivor groups, awareness campaigns, ultrasound services",
    services: ["Breast Cancer Screening", "Survivor Support Groups", "Awareness Campaigns", "Ultrasound Services"],
    contact: {
      phone: "+265 982 554 067",
      website: "bccfmalawi.org",
      email: "bccfmalawi@gmail.com"
    },
    eligibility: "Women requiring breast health services",
    categories: ["Screening", "Mental Health", "Financial"]
  },
  {
    name: "Women Coalition Against Cancer",
    type: "Coalition",
    cost: "Free",
    description: "Women-led policy influence and empowerment, Advocacy & screening",
    services: ["Policy Advocacy", "Women Empowerment", "Cancer Screening", "Community Education"],
    contact: {
      website: "wocaca.org"
    },
    eligibility: "Women and communities affected by cancer",
    categories: ["Screening", "Mental Health"]
  },
  {
    name: "Baylor College of Medicine Children's Foundation Malawi",
    type: "Hospital Foundation",
    cost: "Varies",
    description: "Pediatric cancer care and support services",
    services: ["Child Cancer Treatment", "Family Support", "Nutritional Support", "Medical Care"],
    contact: {
      website: "baylorfoundationmalawi.org"
    },
    eligibility: "Children with cancer",
    categories: ["Financial", "Practical", "Screening"]
  },
  {
    name: "Malawi Health Equity Network",
    type: "NGO",
    cost: "Free platform",
    description: "Crowdfunding platform for cancer treatment expenses",
    services: ["Medical Fundraising", "Emergency Grants", "Family Support", "Financial Counseling"],
    contact: {
      phone: "+265 333 444 555",
      website: "#",
      locations: "Nationwide"
    },
    eligibility: "Malawian citizens with cancer diagnosis",
    categories: ["Financial"]
  },
  {
    name: "Blessings Hospital Foundation",
    type: "Hospital Foundation",
    cost: "Based on income assessment",
    description: "Financial aid for patients receiving treatment at Blessings Hospital",
    services: ["Treatment Subsidies", "Hospital Bill Assistance", "Medication Support", "Family Housing"],
    contact: {
      phone: "+265 111 222 333",
      website: "#",
      locations: "Lilongwe"
    },
    eligibility: "In-patients at Blessings Hospital",
    categories: ["Financial", "Practical"]
  },
  {
    name: "Mental Health Foundation of Malawi",
    type: "Mental Health",
    cost: "Sliding scale based on income",
    description: "Professional counseling and psychological support for cancer patients and families",
    services: ["Individual Counseling", "Family Therapy", "Support Groups", "Grief Counseling", "Trauma Support"],
    contact: {
      phone: "+265 444 555 666",
      website: "#",
      locations: "Lilongwe, Blantyre, Mzuzu"
    },
    eligibility: "Cancer patients, caregivers, family members",
    categories: ["Mental Health"]
  },
  {
    name: "Cancer Survivors Support Network",
    type: "Support Group",
    cost: "Free",
    description: "Peer support groups and survivorship programs",
    services: ["Survivor Support Groups", "Peer Counseling", "Wellness Workshops", "Social Activities", "Mentorship Programs"],
    contact: {
      phone: "+265 777 888 111",
      website: "#",
      locations: "Community centers nationwide"
    },
    eligibility: "Cancer survivors, patients in treatment",
    categories: ["Mental Health", "Practical"]
  },
  {
    name: "St. Gabriel's Hospital Counseling Services",
    type: "Hospital",
    cost: "K5,000 per session (subsidized available)",
    description: "Professional psychosocial support for cancer patients and families",
    services: ["Individual Therapy", "Group Counseling", "Family Support", "Bereavement Counseling", "Child Support"],
    contact: {
      phone: "+265 999 777 444",
      website: "#",
      locations: "Lilongwe"
    },
    eligibility: "Hospital patients and community members",
    categories: ["Mental Health"]
  },
  {
    name: "Patient Transport Malawi",
    type: "Transport Service",
    cost: "Free for registered patients",
    description: "Free transportation to medical appointments for cancer patients",
    services: ["Hospital Transport", "Appointment Shuttles", "Emergency Transport", "Family Transport"],
    contact: {
      phone: "+265 555 666 777",
      website: "#",
      locations: "All major cities"
    },
    eligibility: "Confirmed medical appointments",
    categories: ["Practical"]
  },
  {
    name: "Hope Haven Accommodation",
    type: "Accommodation",
    cost: "K2,000 per night (subsidized rates available)",
    description: "Affordable housing for patients traveling for treatment",
    services: ["Patient Housing", "Family Accommodation", "Meal Services", "Transport Coordination", "Laundry Services"],
    contact: {
      phone: "+265 888 999 000",
      website: "#",
      locations: "Lilongwe, Blantyre"
    },
    eligibility: "Patients traveling from rural areas",
    categories: ["Practical"]
  },
  {
    name: "Nutrition Support Malawi",
    type: "Nutrition Service",
    cost: "Free for qualifying patients",
    description: "Nutritional support and meal programs for cancer patients",
    services: ["Meal Delivery", "Nutrition Counseling", "Dietary Planning", "Supplement Programs", "Cooking Classes"],
    contact: {
      phone: "+265 333 222 111",
      website: "#",
      locations: "Lilongwe, Mzuzu"
    },
    eligibility: "Undergoing cancer treatment",
    categories: ["Practical"]
  }
];

const categoryIcons = {
  "All": Filter,
  "Screening": Heart,
  "Financial": DollarSign,
  "Mental Health": Brain,
  "Practical": Home
};

const SupportPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredOrganizations = supportOrganizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All" || org.categories.includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-8">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Find Support
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Find comprehensive mental, emotional, and practical support for cancer patients, families, and caregivers in Malawi
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="mb-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search organizations, services, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 pl-10 text-sm shadow-md border-border bg-card"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {["All", "Screening", "Financial", "Mental Health", "Practical"].map((category) => {
            const Icon = categoryIcons[category];
            return (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="gap-2 rounded-full"
              >
                <Icon className="h-3 w-3" />
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-center">
        <p className="text-sm text-muted-foreground">
          Found {filteredOrganizations.length} support organizations
        </p>
      </div>

      {/* Organizations Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredOrganizations.map((org, index) => (
          <div key={index} className="rounded-xl border bg-card p-6 shadow-card">
            {/* Header */}
            <div className="mb-4">
              <div className="mb-2 flex items-start justify-between">
                <h3 className="font-display text-lg font-bold text-foreground">{org.name}</h3>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  {org.cost}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-md bg-muted px-2 py-1">{org.type}</span>
                {org.contact.locations && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {org.contact.locations}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
              {org.description}
            </p>

            {/* Services */}
            <div className="mb-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Available Services
              </h4>
              <div className="flex flex-wrap gap-1">
                {org.services.map((service, serviceIndex) => (
                  <span
                    key={serviceIndex}
                    className="rounded-md bg-accent px-2 py-1 text-xs text-accent-foreground"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Eligibility */}
            <div className="mb-4">
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Eligibility
              </h4>
              <p className="text-xs text-muted-foreground">{org.eligibility}</p>
            </div>

            {/* Contact */}
            <div className="space-y-2 border-t pt-4">
              {org.contact.phone && (
                <a href={`tel:${org.contact.phone}`} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
                  <Phone className="h-3 w-3" />
                  {org.contact.phone}
                </a>
              )}
              {org.contact.email && (
                <a href={`mailto:${org.contact.email}`} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
                  <Mail className="h-3 w-3" />
                  {org.contact.email}
                </a>
              )}
              {org.contact.website && org.contact.website !== "#" && (
                <a
                  href={org.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
                >
                  <Globe className="h-3 w-3" />
                  Website
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredOrganizations.length === 0 && (
        <div className="rounded-lg border bg-muted/50 p-8 text-center">
          <p className="text-muted-foreground">No support organizations found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default SupportPage;

import { Phone, Mail, MapPin, Clock, Microscope, TestTube, FileText, Building } from "lucide-react";

const histopathologyLabs = [
  {
    name: "UNC Pathology Lab",
    type: "University Laboratory",
    location: "Lilongwe",
    address: "University of North Carolina Project, Lilongwe",
    phone: "+265 1 755 111",
    email: "pathology@unc.mw",
    description: "Advanced diagnostic pathology services with international standards",
    testsOffered: [
      "Histopathology",
      "Cytopathology", 
      "Immunohistochemistry",
      "Molecular Pathology",
      "Fine Needle Aspiration (FNA)",
      "Biopsy Processing",
      "Frozen Section",
      "Special Stains"
    ],
    hours: "Mon–Fri: 8:00 AM – 5:00 PM",
    specialties: ["Cancer Diagnosis", "Research Support", "Training"],
    targetAudience: "Healthcare Workers, Hospitals, Research Institutions"
  },
  {
    name: "Kamiza Pathology Lab",
    type: "Private Laboratory",
    location: "Blantyre",
    address: "Kamuzu Central Hospital Area, Blantyre",
    phone: "+265 1 871 333",
    email: "info@kamizalab.mw",
    description: "Comprehensive pathology services with focus on cancer diagnostics",
    testsOffered: [
      "Histopathology",
      "Cytopathology",
      "Immunohistochemistry",
      "HPV Testing",
      "Cervical Biopsy Analysis",
      "Breast Pathology",
      "Gastrointestinal Pathology",
      "Lymph Node Biopsy"
    ],
    hours: "Mon–Fri: 7:30 AM – 4:30 PM",
    specialties: ["Women's Health", "Cancer Screening", "Diagnostic Consultation"],
    targetAudience: "Healthcare Workers, District Hospitals, Clinics"
  },
  {
    name: "IBCC Diagnostic Unit",
    type: "Hospital Laboratory",
    location: "Blantyre",
    address: "International Blantyre Cancer Centre, Blantyre",
    phone: "+265 1 871 911",
    email: "lab@ibcc.mw",
    description: "Specialized cancer diagnostics and pathology services",
    testsOffered: [
      "Oncologic Pathology",
      "Tumor Marker Testing",
      "Molecular Diagnostics",
      "Immunohistochemistry",
      "Flow Cytometry",
      "Cytogenetics",
      "Liquid Biopsy",
      "Comprehensive Cancer Panel"
    ],
    hours: "Mon–Fri: 8:00 AM – 5:00 PM",
    specialties: ["Comprehensive Cancer Care", "Advanced Diagnostics", "Clinical Trials Support"],
    targetAudience: "Oncologists, Surgeons, Healthcare Workers"
  },
  {
    name: "Malamulo Pathology Lab",
    type: "Mission Hospital Laboratory",
    location: "Mulanje",
    address: "Malamulo Mission Hospital, Mulanje",
    phone: "+265 1 695 555",
    email: "lab@malamulo.org",
    description: "Pathology services serving southern Malawi with focus on accessibility",
    testsOffered: [
      "Basic Histopathology",
      "Cytopathology",
      "Fine Needle Aspiration",
      "Biopsy Processing",
      "H&E Staining",
      "Special Stains",
      "Pap Smear Analysis",
      "Skin Biopsy"
    ],
    hours: "Mon–Fri: 8:00 AM – 4:00 PM",
    specialties: ["General Pathology", "Community Health", "Training"],
    targetAudience: "Healthcare Workers, Rural Hospitals, Mission Hospitals"
  },
  {
    name: "Queens Pathology Lab",
    type: "Referral Hospital Laboratory",
    location: "Blantyre",
    address: "Queen Elizabeth Central Hospital, Blantyre",
    phone: "+265 1 874 444",
    email: "pathology@qech.gov.mw",
    description: "National referral pathology laboratory with comprehensive services",
    testsOffered: [
      "Comprehensive Histopathology",
      "Cytopathology",
      "Immunohistochemistry",
      "Molecular Pathology",
      "Pediatric Pathology",
      "Hematopathology",
      "Dermatopathology",
      "Autopsy Pathology"
    ],
    hours: "Mon–Fri: 7:30 AM – 4:30 PM",
    specialties: ["Referral Services", "Teaching Hospital", "Research"],
    targetAudience: "Healthcare Workers, Referral Hospitals, Medical Students"
  },
  {
    name: "Pathworks",
    type: "Private Diagnostic Laboratory",
    location: "Lilongwe",
    address: "Area 47, Lilongwe",
    phone: "+265 1 755 777",
    email: "info@pathworks.mw",
    description: "Modern private laboratory with advanced diagnostic capabilities",
    testsOffered: [
      "Digital Pathology",
      "Telepathology",
      "Second Opinion Services",
      "Immunohistochemistry",
      "Molecular Testing",
      "Rapid Diagnostics",
      "Quality Control Services",
      "Consultation Services"
    ],
    hours: "Mon–Fri: 8:00 AM – 5:00 PM, Sat: 9:00 AM – 12:00 PM",
    specialties: ["Digital Innovation", "Quality Assurance", "Rapid Turnaround"],
    targetAudience: "Healthcare Workers, Private Clinics, International Patients"
  }
];

const HistopathologyPage = () => {
  return (
    <div className="container py-8">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Histopathology Services
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Advanced diagnostic laboratory services for healthcare workers. Find specialized pathology labs offering comprehensive cancer diagnostic tests across Malawi.
        </p>
      </div>

      {/* Important Notice for Healthcare Workers */}
      <div className="mb-8 rounded-lg border-l-4 border-primary bg-primary/5 p-4">
        <div className="flex items-start gap-3">
          <Microscope className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <h3 className="font-semibold text-primary">For Healthcare Workers</h3>
            <p className="text-sm text-muted-foreground mt-1">
              These laboratories provide specialized histopathology services for cancer diagnosis. Contact directly for specimen requirements, turnaround times, and pricing information.
            </p>
          </div>
        </div>
      </div>

      {/* Labs Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {histopathologyLabs.map((lab, index) => (
          <div key={index} className="rounded-xl border bg-card p-6 shadow-card">
            {/* Header */}
            <div className="mb-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">{lab.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="rounded-md bg-muted px-2 py-1 text-xs">{lab.type}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {lab.location}
                    </span>
                  </div>
                </div>
                <Building className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{lab.description}</p>
            </div>

            {/* Address */}
            <div className="mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-xs text-muted-foreground">{lab.address}</span>
              </div>
            </div>

            {/* Tests Offered */}
            <div className="mb-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TestTube className="h-3 w-3" />
                Tests Offered
              </h4>
              <div className="grid grid-cols-2 gap-1">
                {lab.testsOffered.map((test, testIndex) => (
                  <span
                    key={testIndex}
                    className="rounded-md bg-accent px-2 py-1 text-xs text-accent-foreground"
                  >
                    {test}
                  </span>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div className="mb-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <FileText className="h-3 w-3" />
                Specialties
              </h4>
              <div className="flex flex-wrap gap-1">
                {lab.specialties.map((specialty, specialtyIndex) => (
                  <span
                    key={specialtyIndex}
                    className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="mb-4">
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Target Audience
              </h4>
              <p className="text-xs text-muted-foreground">{lab.targetAudience}</p>
            </div>

            {/* Hours */}
            <div className="mb-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {lab.hours}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-2 border-t pt-4">
              <a href={`tel:${lab.phone}`} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
                <Phone className="h-3 w-3" />
                {lab.phone}
              </a>
              {lab.email && (
                <a href={`mailto:${lab.email}`} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
                  <Mail className="h-3 w-3" />
                  {lab.email}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Information */}
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 p-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">
          Histopathology Services Overview
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-lg mb-2">Key Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Cancer diagnosis and staging</li>
              <li>• Tumor marker identification</li>
              <li>• Treatment response monitoring</li>
              <li>• Research and clinical trial support</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">For Healthcare Providers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Specimen submission guidelines available</li>
              <li>• Rapid turnaround for urgent cases</li>
              <li>• Consultation services available</li>
              <li>• Quality assurance and accreditation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistopathologyPage;

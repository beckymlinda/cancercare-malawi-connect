import { Search, Microscope, Syringe, Activity, Heart, Shield, BookOpen } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import logo from "@/assets/logo.jpeg";

const pillars = [
  {
    icon: Search,
    title: "1. Screening (Early Detection)",
    goal: "Detect cancer early to improve treatment outcomes.",
    color: "text-primary",
    bgColor: "bg-primary/10",
    services: [
      "Community cancer awareness and health education",
      "Risk assessment and preventive counseling",
      "Cervical cancer screening (VIA, HPV testing, Pap smear)",
      "Breast cancer screening (clinical breast exam, mammography)",
      "Prostate cancer screening (PSA testing)",
      "Colorectal cancer screening (colonoscopy)",
      "Lung cancer screening for high-risk individuals",
      "Genetic screening for hereditary cancer risk",
      "Mobile outreach and community screening programs",
      "Referral pathways for abnormal screening results",
    ],
  },
  {
    icon: Microscope,
    title: "2. Diagnosis",
    goal: "Accurately confirm cancer type and stage.",
    color: "text-accent-foreground",
    bgColor: "bg-accent",
    services: [
      "Clinical consultation and specialist evaluation",
      "Diagnostic imaging (ultrasound, X-ray, CT, MRI)",
      "Biopsy procedures (needle, core, excisional)",
      "Histopathology and cytology analysis",
      "Immunohistochemistry and molecular diagnostics",
      "Tumor marker laboratory testing",
      "Cancer staging investigations",
      "Multidisciplinary tumor board review",
      "Genetic and biomarker testing",
      "Pathology reporting and quality assurance",
    ],
  },
  {
    icon: Syringe,
    title: "3. Treatment",
    goal: "Deliver effective therapy to cure or control cancer.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    services: [
      "Surgical oncology",
      "Chemotherapy",
      "Radiotherapy",
      "Hormone therapy",
      "Targeted therapy",
      "Immunotherapy",
      "Interventional oncology procedures",
      "Multidisciplinary treatment planning",
      "Clinical trials access",
      "Supportive oncology care (infection control, transfusion support)",
    ],
  },
  {
    icon: Activity,
    title: "4. Rehabilitation",
    goal: "Restore physical, emotional, and social functioning after treatment.",
    color: "text-primary",
    bgColor: "bg-primary/10",
    services: [
      "Physical therapy and mobility rehabilitation",
      "Lymphedema management",
      "Speech and swallowing therapy",
      "Occupational therapy",
      "Nutritional rehabilitation",
      "Psychological counseling and mental health services",
      "Social work and patient support services",
      "Fertility and reproductive health counseling",
      "Prosthetics and reconstructive support",
    ],
  },
  {
    icon: Heart,
    title: "5. Survivorship",
    goal: "Support long-term health and quality of life after treatment.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    services: [
      "Long-term follow-up and recurrence monitoring",
      "Management of late treatment effects",
      "Survivorship care planning",
      "Lifestyle counseling (nutrition, physical activity, smoking cessation)",
      "Psychosocial support and survivorship counseling",
      "Peer support groups and patient communities",
      "Return-to-work and vocational support",
      "Family and caregiver support programs",
      "Monitoring for secondary cancers",
    ],
  },
  {
    icon: Shield,
    title: "6. Palliative Care",
    goal: "Improve quality of life through symptom relief and holistic care.",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    services: [
      "Pain management and symptom control",
      "Psychological and emotional support",
      "Spiritual care",
      "Home-based palliative care services",
      "Hospice care",
      "Advance care planning and decision support",
      "Caregiver training and support",
      "End-of-life care planning",
      "Bereavement counseling",
    ],
  },
];

const LearnPage = () => (
  <div className="container py-8">
    {/* Hero */}
    <div className="mb-10 flex flex-col items-center text-center">
      <img src={logo} alt="MuniwaCancer Cancer Care Continuum" className="mb-6 h-56 w-auto rounded-2xl object-contain sm:h-72" />
      <h1 className="flex items-center gap-2 font-display text-2xl font-bold sm:text-3xl">
        <BookOpen className="h-6 w-6 text-primary" />
        Resources
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        This initiative organizes comprehensive cancer services into six pillars, helping patients, caregivers, healthcare workers and the general public understand and access the full spectrum of cancer care.
      </p>
    </div>

    {/* Pillars */}
    <Accordion type="multiple" className="space-y-3">
      {pillars.map((p, i) => {
        const Icon = p.icon;
        return (
          <AccordionItem key={i} value={`pillar-${i}`} className="rounded-lg border bg-card px-5">
            <AccordionTrigger className="py-4 text-left hover:no-underline">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${p.bgColor}`}>
                  <Icon className={`h-5 w-5 ${p.color}`} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold">{p.title}</h2>
                  <p className="text-xs text-muted-foreground">{p.goal}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pb-3 pl-[52px]">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Core Services</h3>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {p.services.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${p.bgColor}`} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  </div>
);

export default LearnPage;

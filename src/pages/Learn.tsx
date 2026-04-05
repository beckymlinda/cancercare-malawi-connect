import { Search, Microscope, Syringe, Activity, Heart, Shield, BookOpen, Info, AlertTriangle, Download, ExternalLink, FileText, Newspaper } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import logo from "@/assets/logo.jpeg";

const downloadableResources = [
  {
    title: "National Cancer Control Strategic Plan",
    description: "Comprehensive strategic plan for cancer control in Malawi, outlining national priorities and implementation framework.",
    fileUrl: "/downloads/national-cancer-control-strategic-plan.pdf",
    fileSize: "PDF - 2.5 MB"
  },
  {
    title: "Malawi Cancer Fact Sheet 2022",
    description: "Key statistics and epidemiological data on cancer burden, risk factors, and healthcare capacity in Malawi.",
    fileUrl: "/downloads/malawi-cancer-fact-sheet-2022.pdf",
    fileSize: "PDF - 1.8 MB"
  },
  {
    title: "Publications and Studies",
    description: "Research publications and studies on cancer in Malawi, including academic papers and health reports.",
    fileUrl: "/downloads/malawi-cancer-publications.pdf",
    fileSize: "PDF - 3.2 MB"
  }
];

const newsUpdates = [
  {
    title: "Malawi Making Strides in the Fight Against Cancer",
    source: "Malawi Broadcasting Corporation",
    url: "https://mbc.mw/malawi-making-strides-in-the-fight-against-cancer-govt/?utm_source=copilot.com",
    date: "Recent",
    description: "Government initiatives and progress in cancer care delivery across the country."
  },
  {
    title: "Kaposi's Sarcoma on the Rise as Malawi Faces Growing Cancer Threat",
    source: "Nyasa Times",
    url: "https://www.nyasatimes.com/kaposi-sarcoma-on-the-rise-as-malawi-faces-growing-cancer-threat/?utm_source=copilot.com",
    date: "Recent",
    description: "Analysis of increasing cancer cases and the challenges facing the healthcare system."
  }
];

const cancerBasics = [
  {
    icon: Info,
    title: "What is Cancer?",
    content: "Cancer is a disease where cells grow uncontrollably, invade nearby tissues, and can spread (metastasize) to other parts of the body. Unlike normal cells that grow, divide, and die in an orderly way, cancer cells continue to grow and divide without dying, creating masses called tumors.",
  },
  {
    icon: AlertTriangle,
    title: "Signs and Symptoms of Common Cancers",
    content: [
      {
        type: "Cervical Cancer",
        symptoms: [
          "Abnormal vaginal bleeding (between periods, after intercourse, or after menopause)",
          "Unusual vaginal discharge (may be watery, bloody, or have a foul odor)",
          "Pelvic pain or pain during intercourse",
          "Lower back pain or leg swelling (in advanced stages)"
        ]
      },
      {
        type: "Breast Cancer",
        symptoms: [
          "Lump or thickening in the breast or underarm area",
          "Change in breast size, shape, or appearance",
          "Nipple changes (inversion, discharge, or scaling)",
          "Skin changes on the breast (dimpling, redness, or puckering)",
          "Breast pain or tenderness"
        ]
      },
      {
        type: "Prostate Cancer",
        symptoms: [
          "Difficulty starting or stopping urination",
          "Weak or interrupted urine flow",
          "Frequent urination, especially at night",
          "Painful urination or ejaculation",
          "Blood in urine or semen",
          "Lower back pain or hip pain (in advanced stages)"
        ]
      }
    ]
  },
  {
    icon: Microscope,
    title: "Cervical Cancer Screening in Malawi",
    content: [
      {
        method: "Visual Inspection with Acetic Acid (VIA)",
        description: "A simple screening method where acetic acid (vinegar) is applied to the cervix. Abnormal areas turn white and can be seen immediately. This is the primary screening method used in Malawi due to its cost-effectiveness and immediate results."
      },
      {
        method: "Pap Smear (Pap Test)",
        description: "A procedure where cells are collected from the cervix and examined under a microscope for abnormalities. While more sensitive than VIA, it requires laboratory facilities and trained personnel, making it less accessible in rural areas."
      },
      {
        method: "HPV Testing",
        description: "Tests for the presence of high-risk human papillomavirus types that cause cervical cancer. This is becoming more available in major hospitals and urban centers in Malawi."
      }
    ]
  },
  {
    icon: Search,
    title: "Breast Cancer Screening in Malawi",
    content: [
      {
        method: "Clinical Breast Examination (CBE)",
        description: "A physical examination performed by trained healthcare providers to check for lumps or other abnormalities. This is the most accessible screening method in Malawi and is often available at district hospitals and health centers."
      },
      {
        method: "Breast Self-Examination (BSE)",
        description: "Women are encouraged to examine their own breasts monthly to detect any changes early. Health education programs teach women the proper technique for BSE."
      },
      {
        method: "Mammography",
        description: "X-ray imaging of the breast tissue to detect tumors that are too small to be felt. Available in major hospitals in Lilongwe, Blantyre, and Mzuzu, but limited in rural areas due to cost and equipment availability."
      }
    ]
  }
];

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
        Learn
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        Comprehensive information about cancer, its symptoms, screening methods, and the complete cancer care pathway in Malawi.
      </p>
    </div>

    {/* Cancer Basics */}
    <div className="mb-10">
      <h2 className="mb-6 font-display text-xl font-bold">Understanding Cancer</h2>
      <Accordion type="multiple" className="space-y-3">
        {cancerBasics.map((item, i) => {
          const Icon = item.icon;
          return (
            <AccordionItem key={i} value={`basics-${i}`} className="rounded-lg border bg-card px-5">
              <AccordionTrigger className="py-4 text-left hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="font-display text-base font-bold">{item.title}</h2>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pb-3 pl-[52px]">
                  {typeof item.content === 'string' ? (
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
                  ) : Array.isArray(item.content) ? (
                    <div className="space-y-4">
                      {item.content.map((section, idx) => (
                        <div key={idx}>
                          <h3 className="mb-2 font-semibold text-sm text-foreground">
                            {section.type || section.method}
                          </h3>
                          {section.symptoms ? (
                            <ul className="space-y-1">
                              {section.symptoms.map((symptom, symptomIdx) => (
                                <li key={symptomIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  {symptom}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-muted-foreground leading-relaxed">{section.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>

    {/* Pillars */}
    <div>
      <h2 className="mb-6 font-display text-xl font-bold">Cancer Care Continuum</h2>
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

    {/* Downloadable Resources */}
    <div className="mb-10">
      <h2 className="mb-6 font-display text-xl font-bold">Downloadable Resources</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {downloadableResources.map((resource, i) => (
          <a
            key={i}
            href={resource.fileUrl}
            download
            className="group rounded-lg border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-sm font-bold text-foreground group-hover:text-primary">
                  {resource.title}
                </h3>
                <p className="text-[10px] text-muted-foreground">{resource.fileSize}</p>
              </div>
              <Download className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{resource.description}</p>
          </a>
        ))}
      </div>
    </div>

    {/* News and Updates */}
    <div className="mb-10">
      <h2 className="mb-6 font-display text-xl font-bold">News and Updates</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {newsUpdates.map((news, i) => (
          <a
            key={i}
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="mb-3 flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <Newspaper className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-sm font-bold text-foreground group-hover:text-primary line-clamp-2">
                  {news.title}
                </h3>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span>{news.source}</span>
                  <span>•</span>
                  <span>{news.date}</span>
                </div>
              </div>
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{news.description}</p>
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default LearnPage;

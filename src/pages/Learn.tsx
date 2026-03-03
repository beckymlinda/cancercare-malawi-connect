import { BookOpen, AlertCircle, CheckCircle, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import learnScreening from "@/assets/learn-screening.jpg";
import learnDoctor from "@/assets/learn-doctor.jpg";

const cancerTypes = [
  {
    name: "Breast Cancer",
    signs: ["A lump in the breast or armpit", "Changes in breast size or shape", "Skin dimpling or puckering", "Nipple discharge or inversion", "Persistent breast pain"],
    screening: "Clinical breast examination and mammography where available. Self-examination is recommended monthly.",
  },
  {
    name: "Cervical Cancer",
    signs: ["Unusual vaginal bleeding", "Pain during intercourse", "Unusual vaginal discharge", "Pelvic pain", "Bleeding after menopause"],
    screening: "VIA (Visual Inspection with Acetic Acid) is widely available in Malawi. Pap smears at equipped facilities. HPV vaccination is recommended for girls.",
  },
  {
    name: "Prostate Cancer",
    signs: ["Difficulty urinating", "Weak urine stream", "Blood in urine or semen", "Pain in the back, hips, or pelvis", "Frequent urination at night"],
    screening: "PSA blood test and digital rectal examination. Men over 50 should discuss screening with their doctor.",
  },
];

const myths = [
  { myth: "Cancer is always a death sentence", fact: "Many cancers are treatable and even curable when detected early." },
  { myth: "Cancer is caused by witchcraft", fact: "Cancer is caused by changes in cells. Risk factors include genetics, lifestyle, and environmental exposure." },
  { myth: "Only old people get cancer", fact: "Cancer can affect people of any age, including children and young adults." },
  { myth: "Cancer is contagious", fact: "Cancer cannot be spread from person to person through touch or proximity." },
  { myth: "There's nothing I can do to prevent cancer", fact: "Healthy diet, exercise, avoiding tobacco, and regular screening can reduce cancer risk significantly." },
];

const LearnPage = () => (
  <div className="container py-8">
    {/* Hero Banner */}
    <div className="relative mb-8 overflow-hidden rounded-xl">
      <img src={learnDoctor} alt="Doctor consulting patient about cancer" className="h-48 w-full object-cover sm:h-64" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
          <BookOpen className="h-6 w-6" />
          Learn About Cancer
        </h1>
        <p className="mt-1 text-sm text-white/80">
          Important information about cancer signs, screening, and care in Malawi
        </p>
      </div>
    </div>

    {/* How Screening Works */}
    <section className="mb-10 overflow-hidden rounded-lg border">
      <img src={learnScreening} alt="Healthcare worker performing cancer screening" className="h-48 w-full object-cover sm:h-56" />
      <div className="bg-accent/30 p-6">
        <h2 className="mb-3 font-display text-lg font-bold">How Cancer Screening Works in Malawi</h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>Cancer screening involves checking for cancer before symptoms appear. In Malawi, screening is available at district hospitals, central hospitals, and through mobile outreach programs.</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-md bg-card p-4">
              <span className="mb-2 block text-2xl">1️⃣</span>
              <h4 className="font-semibold text-foreground">Visit a Center</h4>
              <p className="mt-1">Go to your nearest cancer screening center or attend a mobile clinic.</p>
            </div>
            <div className="rounded-md bg-card p-4">
              <span className="mb-2 block text-2xl">2️⃣</span>
              <h4 className="font-semibold text-foreground">Get Screened</h4>
              <p className="mt-1">Trained health workers will perform the appropriate tests for your risk factors.</p>
            </div>
            <div className="rounded-md bg-card p-4">
              <span className="mb-2 block text-2xl">3️⃣</span>
              <h4 className="font-semibold text-foreground">Get Results</h4>
              <p className="mt-1">You'll receive results and guidance on next steps. Early detection saves lives.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Cancer Types */}
    <section className="mb-10">
      <h2 className="mb-4 font-display text-lg font-bold">Common Cancer Types</h2>
      <div className="space-y-4">
        {cancerTypes.map((ct) => (
          <div key={ct.name} className="rounded-lg border bg-card p-5 shadow-card">
            <h3 className="mb-3 font-display text-base font-bold">{ct.name}</h3>
            <div className="mb-3">
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-emergency">
                <AlertCircle className="h-4 w-4" /> Warning Signs
              </h4>
              <ul className="ml-5 list-disc space-y-1 text-sm text-muted-foreground">
                {ct.signs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-success">
                <CheckCircle className="h-4 w-4" /> Screening
              </h4>
              <p className="text-sm text-muted-foreground">{ct.screening}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Myths vs Facts */}
    <section>
      <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
        <HelpCircle className="h-5 w-5 text-warning" /> Myths vs Facts
      </h2>
      <Accordion type="single" collapsible className="space-y-2">
        {myths.map((m, i) => (
          <AccordionItem key={i} value={`myth-${i}`} className="rounded-lg border bg-card px-4">
            <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">
              <span className="flex items-center gap-2">
                <Badge variant="destructive" className="text-[10px]">MYTH</Badge>
                {m.myth}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex items-start gap-2 pb-2">
                <Badge className="mt-0.5 shrink-0 bg-success text-success-foreground text-[10px]">FACT</Badge>
                <p className="text-sm text-muted-foreground">{m.fact}</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  </div>
);

export default LearnPage;

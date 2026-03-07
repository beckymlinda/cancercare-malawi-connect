import { HandHeart, MapPin, Megaphone, Stethoscope, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const opportunities = [
  { icon: Megaphone, title: "Community Awareness", desc: "Help spread cancer awareness in your community through campaigns and events." },
  { icon: Stethoscope, title: "Screening Outreach", desc: "Support mobile screening clinics reaching rural areas across Malawi." },
  { icon: BookOpen, title: "Education & Training", desc: "Assist with educational materials and training community health workers." },
  { icon: MapPin, title: "Data Collection", desc: "Help map and verify cancer service locations across Malawi." },
];

const Volunteer = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !area) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    toast({ title: "Thank you!", description: "We'll be in touch about volunteer opportunities." });
    setName(""); setEmail(""); setArea(""); setMessage("");
  };

  return (
    <div className="flex flex-col">
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <HandHeart className="mx-auto mb-3 h-10 w-10" />
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Volunteer With Us</h1>
          <p className="mt-4 text-base text-primary-foreground/80">
            Join MuniWaCancer and help bridge gaps in cancer care across Malawi.
          </p>
        </div>
      </section>

      <section className="container max-w-4xl py-12">
        <h2 className="mb-6 font-display text-xl font-bold">Volunteer Opportunities</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {opportunities.map((o) => (
            <div key={o.title} className="rounded-lg border bg-card p-5 shadow-card">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <o.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="font-display text-sm font-bold">{o.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/30 py-12">
        <div className="container max-w-lg">
          <h2 className="mb-6 font-display text-xl font-bold text-center">Sign Up to Volunteer</h2>
          <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border bg-card p-6">
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Full Name *</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-1" />
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Email *</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" className="mt-1" />
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Area of Interest *</Label>
              <Select value={area} onValueChange={setArea}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select area" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="awareness">Community Awareness</SelectItem>
                  <SelectItem value="screening">Screening Outreach</SelectItem>
                  <SelectItem value="education">Education & Training</SelectItem>
                  <SelectItem value="data">Data Collection</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Message (optional)</Label>
              <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about yourself..." className="mt-1" />
            </div>
            <Button type="submit" className="w-full rounded-full font-bold" size="lg">
              Submit Application
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;

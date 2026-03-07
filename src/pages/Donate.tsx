import { useState } from "react";
import { Heart, Shield, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const donors = [
  { name: "Anonymous", amount: "$50", date: "2 days ago", initials: "A", color: "bg-primary" },
  { name: "James Banda", amount: "MWK 25,000", date: "5 days ago", initials: "JB", color: "bg-accent" },
  { name: "Anonymous", amount: "$100", date: "1 week ago", initials: "A", color: "bg-primary" },
  { name: "Grace Phiri", amount: "MWK 50,000", date: "2 weeks ago", initials: "GP", color: "bg-secondary" },
  { name: "Dr. Chimwemwe", amount: "$200", date: "3 weeks ago", initials: "DC", color: "bg-primary" },
  { name: "Sarah M.", amount: "MWK 10,000", date: "1 month ago", initials: "SM", color: "bg-accent" },
];

const fundraisers = [
  { name: "Richard Mwale", raised: "$1,240", goal: "$2,000", progress: 62 },
  { name: "Blantyre Health Workers", raised: "MWK 450,000", goal: "MWK 1,000,000", progress: 45 },
  { name: "RSH Cancer Unit", raised: "$890", goal: "$1,500", progress: 59 },
];

const presetAmounts: Record<string, number[]> = {
  USD: [30, 50, 150, 200],
  MWK: [5000, 10000, 50000, 100000],
};

const Donate = () => {
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorOrg, setDonorOrg] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { toast } = useToast();

  const currencySymbol = currency === "USD" ? "$" : "MWK ";

  const handleDonate = () => {
    const amount = selectedAmount || Number(customAmount);
    if (!amount || !paymentMethod) {
      toast({ title: "Please fill all fields", description: "Select an amount and payment method.", variant: "destructive" });
      return;
    }
    if (!isAnonymous && !donorName) {
      toast({ title: "Please enter your name", description: "Or check 'Remain anonymous'.", variant: "destructive" });
      return;
    }
    toast({ title: "Thank you!", description: `Your donation of ${currencySymbol}${amount.toLocaleString()} via ${paymentMethod} is being processed.` });
    setShowDonateModal(false);
    setSelectedAmount(null);
    setCustomAmount("");
    setPaymentMethod("");
    setDonorName("");
    setDonorEmail("");
    setDonorOrg("");
    setIsAnonymous(false);
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <Heart className="mx-auto mb-3 h-10 w-10" />
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Support Cancer Care in Malawi</h1>
          <p className="mt-4 text-base text-primary-foreground/80">
            Every contribution helps make a difference — donate or start fundraising today.
          </p>
          <Button
            size="lg"
            onClick={() => setShowDonateModal(true)}
            className="mt-6 rounded-full bg-card text-foreground font-bold text-base px-10 hover:bg-card/90"
          >
            Give Now
          </Button>
        </div>
      </section>

      <div className="container max-w-5xl py-12">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-10">
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">About This Cause</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                MuniWaCancer is the nation's first comprehensive digital directory for cancer services. Your donations help us map screening centres, diagnostic labs, treatment facilities, and support providers — transforming a confusing patient journey into a clear, affordable pathway.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 rounded-lg border bg-card p-4">
              {[
                { icon: Shield, label: "No platform fees" },
                { icon: Users, label: "Trusted by partners" },
                { icon: Globe, label: "100% secure" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center text-center gap-1.5">
                  <b.icon className="h-5 w-5 text-primary" />
                  <span className="text-[11px] font-semibold text-muted-foreground">{b.label}</span>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground">Recent Donations</h2>
              <div className="mt-4 divide-y rounded-lg border bg-card">
                {donors.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-primary-foreground ${d.color}`}>
                      {d.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{d.name}</p>
                      <p className="text-xs text-muted-foreground">{d.date}</p>
                    </div>
                    <span className="text-sm font-bold text-primary">{d.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-lg border bg-card p-6 text-center">
              <p className="text-sm text-muted-foreground">Support this cause — every contribution makes a difference!</p>
              <Button onClick={() => setShowDonateModal(true)} className="mt-4 w-full rounded-full font-bold text-base" size="lg">
                Give Now
              </Button>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-display text-base font-bold text-foreground">Be a Fundraiser</h3>
              <p className="mt-2 text-xs text-muted-foreground">Create your own fundraising page and help support this cause.</p>
              <Button variant="outline" className="mt-4 w-full rounded-full font-bold">Start Fundraising</Button>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-foreground mb-3">Active Fundraisers</h3>
              <div className="space-y-3">
                {fundraisers.map((f, i) => (
                  <div key={i} className="rounded-lg border bg-card p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {f.name.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-foreground">{f.name}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span className="font-bold text-primary">{f.raised}</span>
                      <span>of {f.goal}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${f.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Donate Modal */}
      <Dialog open={showDonateModal} onOpenChange={setShowDonateModal}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-center">Make a Donation</DialogTitle>
          </DialogHeader>

          <div className="space-y-5 pt-2">
            {/* Donor Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="anonymous"
                  checked={isAnonymous}
                  onCheckedChange={(checked) => setIsAnonymous(checked as boolean)}
                />
                <Label htmlFor="anonymous" className="text-sm font-medium">Remain anonymous</Label>
              </div>
              {!isAnonymous && (
                <>
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground">Your Name *</Label>
                    <Input value={donorName} onChange={(e) => setDonorName(e.target.value)} placeholder="Full name" className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground">Email</Label>
                    <Input value={donorEmail} onChange={(e) => setDonorEmail(e.target.value)} placeholder="email@example.com" className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground">Organisation (optional)</Label>
                    <Input value={donorOrg} onChange={(e) => setDonorOrg(e.target.value)} placeholder="Organisation name" className="mt-1" />
                  </div>
                </>
              )}
            </div>

            {/* Currency */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Currency</Label>
              <Select value={currency} onValueChange={(v) => { setCurrency(v); setSelectedAmount(null); setCustomAmount(""); }}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollars</SelectItem>
                  <SelectItem value="MWK">MWK - Malawi Kwacha</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Preset amounts */}
            <div className="grid grid-cols-4 gap-2">
              {presetAmounts[currency].map((amt) => (
                <button
                  key={amt}
                  onClick={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                  className={`rounded-lg border py-3 text-sm font-bold transition-colors ${
                    selectedAmount === amt
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  {currencySymbol}{amt.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Or enter custom amount</Label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border bg-card px-3">
                <span className="text-sm font-bold text-muted-foreground">{currencySymbol}</span>
                <Input
                  type="number"
                  placeholder="0"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                  className="border-0 bg-transparent px-0 text-lg font-bold focus-visible:ring-0"
                />
              </div>
            </div>

            {/* Payment method */}
            <div>
              <Label className="text-xs font-semibold text-muted-foreground">Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select payment method" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="PayPal">PayPal</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  <SelectItem value="Airtel Money">Airtel Money</SelectItem>
                  <SelectItem value="Mpamba">Mpamba (TNM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleDonate} className="w-full rounded-full font-bold text-base" size="lg">
              Continue
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Donate;

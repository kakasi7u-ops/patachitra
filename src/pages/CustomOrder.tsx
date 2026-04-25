import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { LotusDivider } from "@/components/Ornaments";
import { ArtworkPlaceholder } from "@/components/ArtworkPlaceholder";
import { Upload, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const options = [
  { t: "Deity & Temple Art", b: "Ganesha, Jagannath, Lakshmi, Durga, your personal ishta devata.", v: "maroon" as const },
  { t: "Wedding & Gifting", b: "Wedding scenes, family tree in Pattachitra style, anniversary pieces.", v: "saffron" as const },
  { t: "Home & Interior Art", b: "Large wall installations, entryway paintings, coordinated sets.", v: "gold" as const },
  { t: "Personal Mythology", b: "Commission your family story told through mythological motifs.", v: "indigo" as const },
  { t: "Corporate & Gifting", b: "Premium branded artworks for institutional gifting.", v: "sand" as const },
  { t: "Memorial Tributes", b: "Honor a loved one through sacred Pattachitra imagery.", v: "forest" as const },
];

const steps = [
  { t: "Share Your Vision", b: "Submit form or WhatsApp your idea." },
  { t: "Artist Consultation", b: "Our master Chitrakara personally discusses your concept." },
  { t: "Sketch Approval", b: "Receive a hand-drawn composition sketch for review." },
  { t: "Sacred Painting Begins", b: "Artist dedicates weeks to bringing your vision to life." },
  { t: "Delivery with Story", b: "Arrives wrapped in Sambalpuri fabric with artist certificate." },
];

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="micro-label text-stone block mb-2">{label}</span>
    {children}
  </label>
);

const inputCls = "w-full bg-ivory border border-gold/30 px-4 py-3 font-body text-[15px] text-charcoal rounded-[3px] focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/20 transition";

const CustomOrder = () => {
  const [type, setType] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your enquiry has been received. A master Chitrakara will reach out within 24 hours.");
  };

  return (
    <>
      <section className="bg-gradient-parchment relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-40" />
        <div className="container relative py-28 lg:py-36 text-center">
          <Reveal>
            <p className="micro-label text-gold mb-4">Bespoke Pattachitra</p>
            <h1 className="font-display text-[44px] md:text-[60px] text-charcoal leading-[1.05]">Commission Your Own <span className="italic text-maroon">Pattachitra Masterpiece</span></h1>
            <p className="font-body text-[17px] leading-[1.85] text-stone max-w-2xl mx-auto mt-6">
              Work directly with a master artisan to create a painting that carries your story, your devotion, or your vision — in the timeless language of Pattachitra.
            </p>
            <LotusDivider className="mt-8" />
          </Reveal>
        </div>
      </section>

      {/* OPTIONS */}
      <section className="py-24">
        <div className="container">
          <Reveal className="text-center mb-14">
            <p className="micro-label text-gold mb-4">Begin With Inspiration</p>
            <h2 className="font-display text-[36px] md:text-[44px] text-charcoal">Choose Your Path of Devotion</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {options.map((o, i) => (
              <Reveal key={o.t} delay={i * 0.07}>
                <button
                  type="button"
                  onClick={() => { setType(o.t); document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" }); }}
                  className={`text-left bg-ivory rounded-xl border overflow-hidden shadow-soft hover:shadow-warm transition w-full ${type === o.t ? "border-maroon ring-2 ring-maroon/30" : "border-gold/25"}`}
                >
                  <ArtworkPlaceholder variant={o.v} badge="" showCorners={false} className="aspect-[16/10] rounded-none border-0" />
                  <div className="p-6">
                    <h3 className="font-display text-[22px] text-charcoal">{o.t}</h3>
                    <p className="font-body text-sm text-stone leading-[1.75] mt-2">{o.b}</p>
                    <span className="text-link-gold mt-4">{type === o.t ? "Selected ✓" : "Select This"}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="enquiry-form" className="py-24 bg-secondary">
        <div className="container max-w-3xl">
          <Reveal>
            <div className="bg-ivory border border-gold/30 rounded-2xl shadow-warm p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-gold-leaf" />
              <div className="text-center mb-10">
                <p className="micro-label text-gold mb-3">Your Vision, Our Brush</p>
                <h2 className="font-display text-[34px] md:text-[40px] text-charcoal">Share Your Sacred Idea</h2>
              </div>
              <form onSubmit={submit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Field label="Full Name"><input required className={inputCls} placeholder="Your name" /></Field>
                  <Field label="Phone / WhatsApp"><input required type="tel" className={inputCls} placeholder="+91" /></Field>
                </div>
                <Field label="Email Address"><input required type="email" className={inputCls} placeholder="you@example.com" /></Field>
                <div className="grid md:grid-cols-2 gap-6">
                  <Field label="Artwork Type">
                    <select className={inputCls} value={type} onChange={e => setType(e.target.value)}>
                      <option value="">Select type</option>
                      {["Deity Art", "Wedding Gift", "Home Decor", "Scroll Painting", "Wall Installation", "Personal Story", "Other"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Preferred Size">
                    <select className={inputCls}>
                      {["Small 8×10", "Medium 12×16", "Large 18×24", "Very Large 24×32", "Custom Size"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Painting Theme / Story">
                  <textarea rows={6} className={inputCls} placeholder="Describe the story, deity, or vision you wish to be painted..." />
                </Field>
                <Field label="Budget Range">
                  <select className={inputCls}>
                    {["₹5,000 – ₹10,000", "₹10,000 – ₹20,000", "₹20,000 – ₹50,000", "₹50,000+", "Flexible"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Reference Image (optional)">
                  <label className="flex items-center justify-center gap-3 border-2 border-dashed border-gold/40 rounded-[3px] py-8 cursor-pointer hover:bg-gold/5 transition">
                    <Upload className="w-5 h-5 text-gold" />
                    <span className="font-body text-sm text-stone">Click to upload an image</span>
                    <input type="file" className="hidden" />
                  </label>
                </Field>
                <Field label="Additional Notes">
                  <textarea rows={3} className={inputCls} placeholder="Anything else our artist should know..." />
                </Field>
                <button className="gold-shimmer w-full bg-maroon text-ivory font-body text-[13px] uppercase tracking-[0.18em] py-4 rounded-[3px] hover:bg-maroon-deep transition">
                  Send My Custom Enquiry
                </button>
              </form>
            </div>

            <a href="https://wa.me/919876543210" className="mt-6 flex items-center justify-center gap-3 bg-sage/20 border border-sage/40 text-charcoal font-body text-[14px] py-4 rounded-[3px] hover:bg-sage/30 transition">
              <MessageCircle className="w-5 h-5 text-sage" />
              Prefer to chat? Describe your dream painting on WhatsApp →
            </a>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28">
        <div className="container">
          <Reveal className="text-center mb-20">
            <p className="micro-label text-gold mb-4">Process</p>
            <h2 className="font-display text-[40px] md:text-[48px] text-charcoal">How Custom Orders Unfold</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08} className="text-center">
                <div className="w-14 h-14 rounded-full bg-maroon text-ivory font-display text-xl mx-auto flex items-center justify-center mb-5 border-4 border-ivory shadow-warm">{i + 1}</div>
                <h3 className="font-display text-[19px] text-charcoal mb-2">{s.t}</h3>
                <p className="font-body text-sm text-stone leading-[1.85]">{s.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomOrder;

import { Reveal } from "@/components/Reveal";
import { LotusDivider } from "@/components/Ornaments";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";

const inputCls = "w-full bg-ivory border border-gold/30 px-4 py-3 font-body text-[15px] text-charcoal rounded-[3px] focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/20 transition";

const faqs = [
  { q: "How do I know my painting is authentic?", a: "Every painting we ship carries a hand-signed certificate of authenticity, the artist's traditional seal, and provenance details from the Raghurajpur Heritage Village. The Geographical Indication tag ensures it is genuine Odisha Pattachitra." },
  { q: "Do you ship internationally?", a: "Yes. We deliver to over 48 countries. International shipments arrive in archival-grade wooden crates within 10–18 business days, fully insured and with all customs documentation." },
  { q: "How long does a custom painting take?", a: "Most custom artworks take between 4 and 12 weeks depending on size, complexity, and the artist's commission queue. Large scroll works can take up to six months — true devotion cannot be rushed." },
  { q: "What payment methods do you accept?", a: "We accept all major credit and debit cards, UPI, bank transfer, and international wire. For custom commissions a 30% advance secures the artist's calendar; the balance is due before dispatch." },
  { q: "Can I visit the artist's studio?", a: "Absolutely. Our partner studios in Raghurajpur welcome cultural visitors by appointment. Reach out via WhatsApp and we will arrange a guided heritage walk and live painting demonstration." },
  { q: "What if my painting is damaged in transit?", a: "Every shipment is fully insured. In the rare event of damage, send photos within 48 hours and we will arrange a replacement or repair by the original artist at no cost to you." },
];

const Contact = () => {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Namaste — your message has reached us. We'll respond within 24 hours.");
  };

  return (
    <>
      <section className="bg-gradient-parchment relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-40" />
        <div className="container relative py-24 lg:py-28 text-center">
          <Reveal>
            <p className="micro-label text-gold mb-4">Get in Touch</p>
            <h1 className="font-display text-[44px] md:text-[60px] text-charcoal leading-[1.05]">Let's Begin a <span className="italic text-maroon">Conversation</span></h1>
            <LotusDivider className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container grid lg:grid-cols-2 gap-16">
          <Reveal>
            <p className="font-body text-[17px] leading-[1.85] text-stone mb-10">
              Whether you seek a specific painting, wish to commission a custom piece, or simply want to learn more about Pattachitra — we are here.
            </p>
            <div className="space-y-7">
              {[
                { Icon: MessageCircle, t: "WhatsApp", v: "+91 9937448585", h: "https://wa.me/919937448585" },
                { Icon: Mail, t: "Email", v: "namaste@chitrasutra.in", h: "mailto:namaste@chitrasutra.in" },
                { Icon: MapPin, t: "Studio Address", v: "3B, PLOT-617, GURUKUL ROAD, near DREAM INDIA SCHOOL, K8 Kalinga Nagar, Kalinganagar, Bhubaneswar, Odisha 751003" },
                { Icon: Clock, t: "Hours", v: "Monday to Saturday, 9am – 7pm IST" },
              ].map(({ Icon, t, v, h }) => (
                <div key={t} className="flex gap-5 items-start pb-7 border-b border-gold/20">
                  <div className="w-12 h-12 rounded-full bg-maroon/10 border border-gold/30 flex items-center justify-center text-maroon flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="micro-label text-gold mb-1">{t}</p>
                    {h ? <a href={h} className="font-display text-[20px] text-charcoal hover:text-maroon transition">{v}</a>
                      : <p className="font-display text-[20px] text-charcoal">{v}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 h-[280px] rounded-xl bg-gradient-to-br from-beige to-stone/30 border border-gold/30 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 pattachitra-pattern opacity-30" />
              <div className="relative text-center">
                <MapPin className="w-10 h-10 text-maroon mx-auto" />
                <p className="font-display text-[22px] text-charcoal mt-3">Kalinganagar, Bhubaneswar</p>
                <p className="micro-label mt-1">Odisha 751003, India</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={submit} className="bg-ivory border border-gold/30 rounded-2xl p-8 md:p-10 shadow-warm relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-gold-leaf" />
              <h2 className="font-display text-[30px] text-charcoal mb-8">Send a Message</h2>
              <div className="space-y-5">
                <div>
                  <span className="micro-label text-stone block mb-2">Name</span>
                  <input required className={inputCls} />
                </div>
                <div>
                  <span className="micro-label text-stone block mb-2">Email</span>
                  <input required type="email" className={inputCls} />
                </div>
                <div>
                  <span className="micro-label text-stone block mb-2">Phone</span>
                  <input type="tel" className={inputCls} />
                </div>
                <div>
                  <span className="micro-label text-stone block mb-2">Subject</span>
                  <select className={inputCls}>
                    {["General Enquiry", "Custom Commission", "Gallery Visit", "Press / Media", "Other"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <span className="micro-label text-stone block mb-2">Message</span>
                  <textarea rows={5} className={inputCls} />
                </div>
                <button className="gold-shimmer w-full bg-maroon text-ivory font-body text-[13px] uppercase tracking-[0.18em] py-4 rounded-[3px] hover:bg-maroon-deep transition">
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary">
        <div className="container max-w-3xl">
          <Reveal className="text-center mb-12">
            <p className="micro-label text-gold mb-4">Frequently Asked</p>
            <h2 className="font-display text-[36px] md:text-[44px] text-charcoal">Wisdom for the Curious</h2>
            <LotusDivider className="mt-6" />
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`f-${i}`} className="bg-ivory border border-gold/25 rounded-lg px-6">
                  <AccordionTrigger className="font-display text-[20px] text-charcoal hover:text-maroon py-5 text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="font-body text-[15px] leading-[1.85] text-stone pb-5">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Contact;

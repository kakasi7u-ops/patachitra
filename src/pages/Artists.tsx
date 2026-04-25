import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { LotusDivider } from "@/components/Ornaments";
import { ArrowRight } from "lucide-react";

const artists = [
  { i: "GM", n: "Guru Gopinath Moharana", y: 38, sp: "Jagannath & Dashavatara", b: "Born in Raghurajpur, Gopinath learned his first brush strokes at age seven, tracing the outline of Lord Jagannath on a torn canvas. Today, his paintings hang in the Odisha State Museum.", grad: "from-saffron/60 to-maroon" },
  { i: "LD", n: "Smt. Laxmipriya Devi", y: 24, sp: "Krishna Leela & Floral Borders", b: "One of the few female master painters in Raghurajpur, Laxmipriya's delicate border work is considered unmatched in the Chitrakara community.", grad: "from-gold-soft to-saffron" },
  { i: "RM", n: "Ramakanta Mahapatra", y: 45, sp: "Ramayana & Mahabharata Scrolls", b: "A living legend who has exhibited in New York, London, and Tokyo. His epic scroll paintings take 4–6 months to complete.", grad: "from-stone to-maroon-deep" },
  { i: "DJ", n: "Debashish Jena", y: 9, sp: "Contemporary Pattachitra Fusion", b: "Debashish represents the next generation — preserving the sacred techniques while bringing Pattachitra to a new audience of global art lovers.", grad: "from-beige to-stone" },
];

const steps = [
  { t: "Preparing the Canvas", b: "Cotton cloth soaked in tamarind paste, dried and polished with stone to create the traditional patta surface." },
  { t: "Designing the Composition", b: "The master artist visualizes the complete story first. No pencil drafts — the composition lives in mind and memory." },
  { t: "Charcoal Outlining", b: "Fine hand-ground charcoal lines define the figures, sacred geometries, and mythological narratives." },
  { t: "Natural Color Preparation", b: "Minerals, conch shells, lamp black, and plant extracts are hand-ground into pigments. Each color takes hours to prepare." },
  { t: "Layer-by-Layer Painting", b: "Colors applied in precise sequence. Multiple layers build depth and luminosity impossible to replicate mechanically." },
  { t: "Final Detailing & Finishing", b: "Finest brushwork adds micro-details. A thin coat of lacquer seals and preserves the painting. Artist signs with traditional seal." },
];

const Artists = () => {
  return (
    <>
      <section className="bg-gradient-parchment relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-40" />
        <div className="container relative py-28 lg:py-36 text-center">
          <Reveal>
            <p className="micro-label text-gold mb-4">Master Chitrakaras</p>
            <h1 className="font-display text-[44px] md:text-[64px] text-charcoal leading-[1.05]">The Hands Behind <span className="italic text-maroon">Every Story</span></h1>
            <p className="font-body text-[17px] leading-[1.85] text-stone max-w-2xl mx-auto mt-6">
              Meet the master Chitrakara artisans of Raghurajpur — a living heritage village where every family has painted for generations.
            </p>
            <LotusDivider className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section className="py-28">
        <div className="container grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {artists.map((a, i) => (
            <Reveal key={a.i} delay={i * 0.08}>
              <div className="bg-ivory border border-gold/25 rounded-xl p-7 text-center shadow-soft hover:shadow-warm transition h-full">
                <div className={`w-28 h-28 rounded-full mx-auto bg-gradient-to-br ${a.grad} flex items-center justify-center font-display text-3xl text-ivory shadow-warm border-2 border-gold/40`}>
                  {a.i}
                </div>
                <h3 className="font-display text-[22px] text-charcoal mt-5">{a.n}</h3>
                <p className="font-body text-[12px] text-stone mt-1">Master Chitrakara, {a.i === "DJ" ? "Next Generation" : "3rd Generation"}</p>
                <span className="inline-block mt-3 bg-gold/15 border border-gold/40 text-maroon font-body text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full">{a.sp}</span>
                <p className="font-display italic text-maroon text-lg mt-3">{a.y} years of devotion</p>
                <p className="font-body text-[14px] leading-[1.75] text-stone mt-4">{a.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28 bg-secondary">
        <div className="container max-w-5xl">
          <Reveal className="text-center mb-20">
            <p className="micro-label text-gold mb-4">The Sacred Method</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">Six Steps, One <span className="italic text-maroon">Devotion</span></h2>
          </Reveal>
          <div className="space-y-12">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <div className={`grid md:grid-cols-[1fr_3fr] gap-8 items-start ${i % 2 ? "md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1 md:text-right" : ""}`}>
                  <div className={`${i % 2 ? "md:text-right" : ""}`}>
                    <span className="font-display text-[64px] text-gold/70 leading-none block">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[26px] text-charcoal mb-3">{s.t}</h3>
                    <p className="font-body text-[16px] leading-[1.85] text-stone">{s.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-maroon text-ivory py-28 relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-15" />
        <div className="container relative max-w-3xl text-center">
          <Reveal>
            <p className="font-display italic text-[26px] md:text-[36px] leading-[1.45]">
              &ldquo;When I paint Lord Jagannath, my hand is not my own. It belongs to every Chitrakara before me who looked at the same deity with the same devotion.&rdquo;
            </p>
            <p className="font-display text-gold mt-8">— Guru Gopinath Moharana</p>
            <LotusDivider className="my-10 [&_svg]:text-gold" />
            <Link to="/custom-order" className="inline-flex items-center gap-3 border border-ivory text-ivory font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px] hover:bg-ivory/10 transition">
              Commission a Painting from a Master Artist <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Artists;

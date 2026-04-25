import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { LotusDivider, PattachitraBorder } from "@/components/Ornaments";
import { ArtworkPlaceholder } from "@/components/ArtworkPlaceholder";

const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0; const dur = 1800; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.floor(start + (to - start) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
};

const timeline = [
  { y: "1500s", t: "Birth in the Jagannath Temple", b: "The first Pattachitras emerged as ritual substitutes when the temple deities were under sacred restoration." },
  { y: "1600s", t: "Patta Scrolls Develop", b: "Long narrative scrolls retelling the Ramayana and Mahabharata begin to travel beyond Puri." },
  { y: "1800s", t: "Royal Maratha Patronage", b: "Maratha kings of Odisha commissioned grand temple murals, elevating Pattachitra into court art." },
  { y: "1955", t: "Government Recognition", b: "The Government of India formally recognised the Chitrakara community as guardians of national heritage." },
  { y: "2003", t: "Geographical Indication Tag", b: "Odisha Pattachitra received its GI Tag, protecting its identity worldwide." },
  { y: "Today", t: "Global Living Heritage", b: "UNESCO listed, collected in 48 countries — and still hand-painted only in Raghurajpur and surrounding villages." },
];

const colors = [
  { n: "Stone White", s: "Powdered conch shell", c: "from-ivory to-beige" },
  { n: "Vermilion Red", s: "Hingula mineral", c: "from-saffron/60 to-maroon" },
  { n: "Lamp Black", s: "Deepa kali soot", c: "from-stone to-charcoal" },
  { n: "Indigo Blue", s: "Neel plant extract", c: "from-stone/60 to-maroon-deep" },
  { n: "Turmeric Yellow", s: "Haldi root paste", c: "from-gold-soft to-gold" },
];

const Heritage = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-gradient-maroon text-ivory overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-15" />
        <div className="container relative py-28 lg:py-40 text-center">
          <Reveal>
            <p className="micro-label text-gold mb-5">Our Heritage</p>
            <h1 className="font-display text-[44px] md:text-[68px] leading-[1.05] max-w-4xl mx-auto">
              Preserving the Soul of Odisha's <span className="italic text-gold">Living Art</span>
            </h1>
            <p className="font-body text-[17px] leading-[1.85] text-ivory/85 max-w-2xl mx-auto mt-8">
              For over 500 years, the Chitrakara community of Puri has painted stories of gods, heroes, and devotion onto handmade cloth canvas. We are their voice in the modern world.
            </p>
            <LotusDivider className="mt-10 [&_svg]:text-gold" />
          </Reveal>
        </div>
        <PattachitraBorder className="opacity-30" />
      </section>

      {/* WHAT IS PATTACHITRA */}
      <section className="py-28">
        <div className="container grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="micro-label text-gold mb-4">A Living Craft</p>
            <h2 className="font-display text-[40px] md:text-[48px] text-charcoal leading-tight">Pattachitra — The <span className="italic text-maroon">Cloth Picture</span></h2>
            <div className="space-y-5 mt-8 font-body text-[16px] leading-[1.9] text-stone">
              <p>The word <em>Pattachitra</em> is born from two Sanskrit roots — <em>patta</em> (cloth) and <em>chitra</em> (picture). For over five centuries, it has been the sacred visual language of Odisha, painted exclusively by hereditary artist families known as Chitrakaras.</p>
              <p>Its origin lies inside the Jagannath Temple of Puri, where painted cloth representations served the deities during ritual restoration periods. From there, the form spread into devotional homes, temple processions, and royal courts.</p>
              <p>Every Pattachitra begins with the patta itself — handmade cotton cloth bonded with tamarind paste and polished smooth with river stones. Pigments are ground from minerals, conch shells, lamp soot, and plant extracts — never industrial colors.</p>
              <p>In 2003, Odisha Pattachitra received the Geographical Indication tag, protecting its authenticity. Today UNESCO honours it as Intangible Cultural Heritage — a fragile, breathing tradition still kept alive by fewer than 200 master families.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ArtworkPlaceholder variant="gold" badge="UNESCO Heritage" caption="500 Years of Tradition" className="aspect-[4/5] rounded-lg" />
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-28 bg-secondary">
        <div className="container max-w-5xl">
          <Reveal className="text-center mb-20">
            <p className="micro-label text-gold mb-4">Cultural Timeline</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">Five Hundred Years of <span className="italic text-maroon">Living Tradition</span></h2>
          </Reveal>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold/40 hidden md:block" />
            {timeline.map((m, i) => (
              <Reveal key={m.y} delay={i * 0.05}>
                <div className={`grid md:grid-cols-2 gap-8 mb-14 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                    <span className="font-display text-[56px] text-gold leading-none block">{m.y}</span>
                    <h3 className="font-display text-[24px] text-maroon mt-2">{m.t}</h3>
                  </div>
                  <div className={`${i % 2 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <p className="font-body text-[15px] leading-[1.85] text-stone">{m.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 bg-secondary border-y border-gold/25">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            { n: 500, s: "+", l: "Years of Tradition" },
            { n: 200, s: "+", l: "Master Artisans" },
            { n: 1000, s: "+", l: "Artworks Created" },
            { n: 48, s: "", l: "Countries Reached" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="font-display text-[56px] md:text-[72px] text-maroon leading-none">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <p className="micro-label text-stone mt-3">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COLORS */}
      <section className="py-28">
        <div className="container">
          <Reveal className="text-center mb-16">
            <p className="micro-label text-gold mb-4">Natural Pigments</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">Colors Born from the <span className="italic text-maroon">Earth</span></h2>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
            {colors.map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08} className="text-center">
                <div className={`w-32 h-32 rounded-full mx-auto bg-gradient-to-br ${c.c} shadow-warm border border-gold/30`} />
                <h3 className="font-display text-[20px] text-charcoal mt-5">{c.n}</h3>
                <p className="font-body italic text-sm text-stone mt-1">{c.s}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-28 bg-gradient-parchment">
        <div className="container max-w-3xl text-center">
          <Reveal>
            <p className="font-display italic text-[26px] md:text-[36px] leading-[1.45] text-charcoal">
              &ldquo;We do not sell paintings. We carry forward a living tradition — one brushstroke, one prayer, one family at a time.&rdquo;
            </p>
            <LotusDivider className="my-8" />
            <p className="font-body text-[16px] leading-[1.85] text-stone">
              Odisha India Craft(OIC) exists to bring authentic Odisha Pattachitra into modern homes without diluting a single grain of its sacred process. Every rupee from every painting flows back to the Chitrakara families and the cultural ecosystem of Raghurajpur.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Heritage;

import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Leaf, ScrollText } from "lucide-react";
import { ArtworkPlaceholder } from "@/components/ArtworkPlaceholder";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { LotusDivider, PattachitraBorder, PattachitraEye } from "@/components/Ornaments";
import { artworks } from "@/data/artworks";
import imgJagannath from "@/assets/art-jagannath.jpg";
import imgKrishna from "@/assets/art-krishna.jpg";
import imgMahabharata from "@/assets/art-mahabharata.jpg";
import imgDashavatar from "@/assets/art-dashavatar.jpg";
import imgTempleRitual from "@/assets/art-temple-ritual.jpg";
import imgTree from "@/assets/art-tree-of-life.jpg";
import imgArtisan from "@/assets/hero-artisan.jpg";

const categories = [
  { name: "Jagannath Pattachitra", count: 12, variant: "maroon" as const, image: imgJagannath },
  { name: "Krishna Leela", count: 9, variant: "saffron" as const, image: imgKrishna },
  { name: "Ramayana & Mahabharata", count: 14, variant: "indigo" as const, image: imgMahabharata },
  { name: "Dashavatar", count: 7, variant: "gold" as const, image: imgDashavatar },
  { name: "Temple Rituals", count: 6, variant: "sand" as const, image: imgTempleRitual },
  { name: "Tree of Life", count: 5, variant: "forest" as const, image: imgTree },
];

const pillars = [
  { n: "01", t: "Hand-Ground Natural Colors", b: "Mineral stones, conch shells and plant extracts patiently ground into living pigments — the way it has been done for five centuries." },
  { n: "02", t: "Centuries-Old Chitrakara Lineage", b: "Every painting carries the muscle-memory of artist families who have served the Jagannath temple for generations." },
  { n: "03", t: "Tamarind-Soaked Cotton Canvas", b: "The patta itself is handmade — cotton cloth bonded with tamarind paste, sun-dried, and polished smooth with river stones." },
  { n: "04", t: "Each Artwork is One of One", b: "No prints, no replicas. Every painting is a singular act of devotion that will never exist again." },
  { n: "05", t: "Certificate of Authenticity", b: "Each piece arrives with the artist's seal, story, and a certificate validating it as a true Odisha Pattachitra." },
];

const process = [
  { t: "Preparing the Canvas", b: "Tamarind paste binds cotton cloth, dried and polished into the sacred patta surface." },
  { t: "Traditional Sketching", b: "Charcoal lines drawn from memory — no pencil drafts, only inherited vision." },
  { t: "Natural Color Preparation", b: "Stones, shells, lamp black and herbs ground for hours into luminous pigments." },
  { t: "Hand Painting", b: "Layer upon layer, color is laid like prayer — slow, deliberate, devotional." },
  { t: "Finishing & Certification", b: "A lacquer seal, the artist's mark, and the certificate of authenticity." },
];

const testimonials = [
  { q: "I bought a Jagannath Pattachitra for my pooja room. Every morning I feel a different energy in it. This is not a purchase — it is a blessing.", n: "Anjali Mehta, Mumbai" },
  { q: "The craftsmanship is unlike anything I have seen in a modern art store. This piece is now the centerpiece of my living room. Museum quality.", n: "Rahul Sen, Bengaluru" },
  { q: "Ordered a custom Krishna Leela piece for our wedding anniversary. The artist captured our love story through traditional motifs beautifully.", n: "Priya & Arjun, Delhi" },
];

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-gradient-parchment overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-50 pointer-events-none" />
        <div className="container relative grid lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center pt-12 pb-24 lg:pt-20 lg:pb-32 min-h-[calc(100vh-6rem)]">
          <Reveal>
            <p className="micro-label text-gold mb-6">Classical Odisha Pattachitra Art</p>
            <h1 className="font-display italic font-light text-[44px] sm:text-[56px] lg:text-[72px] xl:text-[84px] leading-[1.05] text-charcoal">
              Timeless Art,<br />
              Handcrafted with Stories of <span className="text-maroon">Devotion</span> & Heritage
            </h1>
            <p className="mt-8 font-body text-[17px] leading-[1.85] text-stone max-w-xl">
              Each painting is a living prayer — born from sacred tradition, painted with earth's own colors, and carried forward by master artisans of Odisha.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/gallery" className="gold-shimmer inline-flex items-center gap-3 bg-maroon text-ivory font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px] hover:bg-maroon-deep transition-all">
                Explore Artworks <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/custom-order" className="inline-flex items-center gap-3 border border-gold text-maroon font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px] hover:bg-gold/10 transition-all">
                Request Custom Artwork
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 pt-8 border-t border-gold/20">
              {[
                { Icon: Sparkles, t: "100% Handmade" },
                { Icon: Leaf, t: "Natural Colors" },
                { Icon: ScrollText, t: "Certificate of Authenticity" },
              ].map(({ Icon, t }) => (
                <div key={t} className="flex items-center gap-2 text-stone">
                  <Icon className="w-4 h-4 text-gold" />
                  <span className="font-body text-[12px] uppercase tracking-[0.14em]">{t}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="relative">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <ArtworkPlaceholder
                variant="maroon"
                badge="Pattachitra"
                caption="Jagannath, Hand-Painted"
                image={imgJagannath}
                className="aspect-[4/5] rounded-lg"
              />
              <div className="absolute -bottom-6 -left-6 hidden md:block bg-ivory border border-gold/30 px-5 py-4 rounded shadow-warm">
                <PattachitraEye className="w-10 h-7" />
                <p className="font-display italic text-[15px] text-maroon mt-2">Painted in Raghurajpur</p>
              </div>
            </div>
          </Reveal>
        </div>
        <PattachitraBorder className="opacity-40" />
      </section>

      {/* HERITAGE INTRO STRIP */}
      <section className="bg-secondary py-20">
        <div className="container">
          <Reveal>
            <p className="font-display italic text-center text-[24px] md:text-[32px] leading-[1.45] text-charcoal max-w-4xl mx-auto">
              &ldquo;Pattachitra is not just a painting — it is a prayer in pigment, a poem in line, a story that breathes across centuries.&rdquo;
            </p>
            <LotusDivider className="mt-8" />
          </Reveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-28">
        <div className="container">
          <Reveal className="text-center mb-16">
            <p className="micro-label text-gold mb-4">Explore by Tradition</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal leading-tight">Sacred Themes, Eternal Stories</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08}>
                <Link to="/gallery" className="group block bg-ivory rounded-xl border border-gold/20 overflow-hidden shadow-soft hover:shadow-warm hover:border-gold transition-all duration-700">
                  <ArtworkPlaceholder variant={c.variant} image={c.image} badge="" className="aspect-[4/3] rounded-none border-0 group-hover:scale-[1.04] transition-transform duration-700" showCorners={false} />
                  <div className="p-6 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-[20px] text-charcoal group-hover:text-maroon transition-colors">{c.name}</h3>
                      <p className="micro-label mt-1">{c.count} Artworks</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gold group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-28 bg-secondary">
        <div className="container">
          <Reveal className="text-center mb-16">
            <p className="micro-label text-gold mb-4">Curated Collection</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">Artworks That Carry Living Stories</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {artworks.slice(0, 4).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.1}><ProductCard artwork={a} /></Reveal>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/gallery" className="text-link-gold">View All Artworks <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* FIVE PILLARS */}
      <section className="py-28">
        <div className="container max-w-5xl">
          <Reveal className="text-center mb-20">
            <p className="micro-label text-gold mb-4">Why Our Art Is Special</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">The Five Pillars of Pattachitra</h2>
          </Reveal>
          <div className="space-y-12">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <div className={`grid md:grid-cols-[1fr_3fr] gap-8 items-start pl-6 border-l-2 border-gold/40 ${i % 2 ? "md:pl-12" : ""}`}>
                  <span className="font-display text-[72px] leading-none text-gold/40">{p.n}</span>
                  <div>
                    <h3 className="font-display text-[28px] text-charcoal mb-3">{p.t}</h3>
                    <p className="font-body text-[16px] leading-[1.85] text-stone">{p.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ARTIST FEATURE — DARK */}
      <section className="bg-gradient-maroon text-ivory relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-10" />
        <div className="container grid lg:grid-cols-2 gap-16 py-28 items-center relative">
          <Reveal>
            <ArtworkPlaceholder variant="indigo" badge="Master at Work" caption="Raghurajpur Studio" image={imgArtisan} className="aspect-[4/5] rounded-lg" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="micro-label text-gold mb-6">Voice of the Chitrakara</p>
            <p className="font-display italic text-[26px] md:text-[34px] leading-[1.4] text-ivory">
              &ldquo;I do not paint with a brush alone. I paint with every story my grandmother taught me, every prayer I offered at the temple, every sunrise I watched over the Chilika lake.&rdquo;
            </p>
            <p className="font-display text-gold mt-8 text-lg">— Padmashri Sudarshan Patnaik, Master Chitrakara</p>
            <Link to="/artists" className="inline-flex items-center gap-3 mt-10 text-ivory font-body text-[13px] uppercase tracking-[0.15em] border-b border-gold pb-2 hover:gap-5 transition-all">
              Meet Our Artists <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28">
        <div className="container">
          <Reveal className="text-center mb-20">
            <p className="micro-label text-gold mb-4">The Sacred Process</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">From Canvas to Calling</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 relative">
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] border-t border-dashed border-gold/40" />
            {process.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1} className="text-center relative">
                <div className="w-14 h-14 rounded-full bg-maroon text-ivory font-display text-xl mx-auto flex items-center justify-center mb-5 relative z-10 border-4 border-ivory shadow-warm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-[20px] text-charcoal mb-2">{s.t}</h3>
                <p className="font-body text-[14px] text-stone leading-[1.85]">{s.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 bg-secondary">
        <div className="container">
          <Reveal className="text-center mb-16">
            <p className="micro-label text-gold mb-4">Voices of Devotees</p>
            <h2 className="font-display text-[40px] md:text-[52px] text-charcoal">Stories from Our Patrons</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-ivory border border-gold/25 rounded-xl p-8 shadow-soft h-full">
                  <div className="flex gap-1 text-gold mb-5">{"★★★★★".split("").map((s, k) => <span key={k}>{s}</span>)}</div>
                  <p className="font-display italic text-[18px] leading-[1.6] text-charcoal">&ldquo;{t.q}&rdquo;</p>
                  <div className="mt-6 pt-6 border-t border-gold/15 flex items-center justify-between">
                    <span className="font-body text-sm text-stone">{t.n}</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] bg-maroon/10 text-maroon px-2 py-1 rounded">Verified Buyer</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-gradient-maroon text-ivory overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-15" />
        <div className="container relative py-28 text-center">
          <Reveal>
            <h2 className="font-display text-[40px] md:text-[60px] leading-[1.1] max-w-3xl mx-auto">
              Bring Home a Living Piece of <span className="italic text-gold">Indian Heritage</span>
            </h2>
            <LotusDivider className="my-8 [&_svg]:text-gold" />
            <p className="font-body text-[17px] leading-[1.85] text-ivory/80 max-w-2xl mx-auto">
              Every painting we send is wrapped in handmade paper, accompanied by the artist's story, and certified as authentic Pattachitra art.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link to="/gallery" className="gold-shimmer bg-gold text-charcoal font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px]">Shop All Artworks</Link>
              <Link to="/custom-order" className="border border-ivory/60 text-ivory font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px] hover:bg-ivory/10 transition">Commission Custom Artwork</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Home;

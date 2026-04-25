import { Link, useParams } from "react-router-dom";
import { ArtworkPlaceholder } from "@/components/ArtworkPlaceholder";
import { artworks } from "@/data/artworks";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { LotusDivider } from "@/components/Ornaments";

const ProductDetail = () => {
  const { id } = useParams();
  const artwork = artworks.find(a => a.id === id) ?? artworks[0];
  const related = artworks.filter(a => a.id !== artwork.id).slice(0, 4);

  return (
    <>
      <section className="py-16 lg:py-20">
        <div className="container">
          <p className="micro-label text-gold mb-8">
            <Link to="/" className="hover:text-maroon">Home</Link> ›{" "}
            <Link to="/gallery" className="hover:text-maroon">Gallery</Link> › {artwork.category}
          </p>

          <div className="grid lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16">
            {/* GALLERY */}
            <Reveal>
              <div className="relative">
                <ArtworkPlaceholder variant={artwork.variant} image={artwork.image} caption={artwork.title} className="aspect-[4/5] rounded-lg" />
                <div className="absolute bottom-4 left-4 bg-ivory/95 border border-gold/40 px-3 py-2 rounded-sm flex items-center gap-2 text-maroon text-[11px] uppercase tracking-[0.14em]">
                  <ShieldCheck className="w-4 h-4" /> Certificate of Authenticity
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-6">
                {(["saffron", "gold", "indigo", "sand"] as const).map((v, i) => (
                  <ArtworkPlaceholder key={i} variant={v} badge="" showCorners={false} className="aspect-square rounded-md cursor-pointer hover:scale-105 transition-transform" />
                ))}
              </div>
            </Reveal>

            {/* DETAILS */}
            <Reveal delay={0.15}>
              <p className="micro-label text-gold mb-4">{artwork.category.toUpperCase()}</p>
              <h1 className="font-display text-[36px] md:text-[44px] text-charcoal leading-[1.1]">{artwork.title}</h1>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-gold tracking-widest">★★★★★</span>
                <span className="font-body text-sm text-stone">4.9 (32 reviews)</span>
              </div>
              <p className="font-display text-[34px] text-maroon mt-6">{artwork.price}</p>

              <div className="ornament-divider my-8"><span className="text-gold">◆</span></div>

              <dl className="space-y-3 font-body text-[14px]">
                {[
                  ["Medium", artwork.medium],
                  ["Size", artwork.size],
                  ["Canvas", "Tamarind-paste cotton patta"],
                  ["Making Time", "6 – 8 weeks"],
                  ["Availability", "Single original — One of One"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-2 border-b border-gold/15">
                    <dt className="text-stone uppercase tracking-[0.14em] text-[11px]">{k}</dt>
                    <dd className="text-charcoal">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap gap-2 mt-6">
                {["Handcrafted", "One of a Kind", "Natural Colors"].map(b => (
                  <span key={b} className="bg-gold/15 border border-gold/40 text-maroon font-body text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full">{b}</span>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <button className="gold-shimmer w-full bg-maroon text-ivory font-body text-[13px] uppercase tracking-[0.15em] py-4 rounded-[3px] hover:bg-maroon-deep transition">
                  Add to Enquiry
                </button>
                <a href="https://wa.me/919876543210" className="w-full border border-gold text-maroon flex items-center justify-center gap-3 font-body text-[13px] uppercase tracking-[0.15em] py-4 rounded-[3px] hover:bg-gold/10 transition">
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <Link to="/custom-order" className="block text-center text-maroon underline underline-offset-4 font-body text-sm">
                  Request Similar Custom Artwork
                </Link>
              </div>
            </Reveal>
          </div>

          {/* TABS */}
          <Reveal className="mt-24 max-w-4xl mx-auto">
            <Accordion type="single" collapsible defaultValue="story" className="border-y border-gold/25">
              {[
                { v: "story", t: "The Story Behind This Painting", b: "This Pattachitra captures Lord Jagannath in his sacred Ratha Yatra form — the moving deity who comes out of the Puri temple once a year to be among his devotees. The bold round eyes, the abstract form, and the marigold yellow halo are not stylistic choices but devotional truths inherited across five centuries of Chitrakara families." },
                { v: "artist", t: "About the Artist", b: "Master Gopinath Moharana, a third-generation Chitrakara from Raghurajpur Heritage Village, has been painting Pattachitra for over 35 years. His works hang in the Odisha State Museum and have been exhibited at the Smithsonian." },
                { v: "culture", t: "Cultural Significance", b: "In Odishan culture, a Jagannath Pattachitra is far more than decoration. It is a presence. Families place it in pooja rooms as the household deity itself, believing the eyes of Jagannath watch over the home with protection and blessings." },
                { v: "care", t: "Care Instructions", b: "Keep away from direct sunlight and dampness. Wipe gently with a dry, soft cotton cloth once a month. Avoid water, oil, and chemical cleaners. Frame under museum-grade UV glass for longevity beyond a century." },
                { v: "ship", t: "Shipping & Packaging", b: "Each artwork is hand-wrapped in traditional Sambalpuri fabric, then placed in an acid-free archival sleeve and a wooden export-grade crate. Delivery: 5–10 business days within India, 10–18 days worldwide. All shipments are fully insured." },
              ].map(item => (
                <AccordionItem key={item.v} value={item.v} className="border-gold/20">
                  <AccordionTrigger className="font-display text-[20px] text-charcoal hover:text-maroon py-6 text-left">{item.t}</AccordionTrigger>
                  <AccordionContent className="font-body text-[15px] leading-[1.85] text-stone pb-6">{item.b}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-24 bg-secondary">
        <div className="container">
          <Reveal className="text-center mb-12">
            <p className="micro-label text-gold mb-4">Continue Exploring</p>
            <h2 className="font-display text-[40px] md:text-[48px] text-charcoal">You May Also Revere</h2>
            <LotusDivider className="mt-6" />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {related.map((a, i) => <Reveal key={a.id} delay={i * 0.08}><ProductCard artwork={a} /></Reveal>)}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;

import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { artworks, categories } from "@/data/artworks";
import { LotusDivider } from "@/components/Ornaments";

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = artworks.filter(a =>
      (active === "All" || a.category.toLowerCase().includes(active.toLowerCase())) &&
      (query === "" || a.title.toLowerCase().includes(query.toLowerCase()))
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, "")));
    if (sort === "price-desc") list = [...list].sort((a, b) => parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, "")));
    return list;
  }, [active, query, sort]);

  return (
    <>
      <section className="bg-gradient-parchment relative overflow-hidden">
        <div className="absolute inset-0 pattachitra-pattern opacity-40" />
        <div className="container relative py-24 lg:py-32 text-center">
          <Reveal>
            <p className="micro-label text-gold mb-4">
              <Link to="/" className="hover:text-maroon">Home</Link> &nbsp;›&nbsp; Gallery
            </p>
            <h1 className="font-display text-[48px] md:text-[64px] text-charcoal leading-[1.05]">The Gallery of <span className="italic text-maroon">Sacred Art</span></h1>
            <p className="font-body text-[17px] leading-[1.85] text-stone max-w-2xl mx-auto mt-6">
              A curated collection of authentic Pattachitra paintings, each handcrafted by master artisans of Odisha.
            </p>
            <LotusDivider className="mt-8" />
          </Reveal>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="sticky top-[72px] z-30 bg-ivory/95 backdrop-blur-md border-b border-gold/25 shadow-soft">
        <div className="container py-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`whitespace-nowrap px-5 py-2 rounded-full font-body text-[12px] uppercase tracking-[0.14em] border transition-all ${
                  active === c
                    ? "bg-maroon text-ivory border-maroon"
                    : "bg-transparent text-stone border-gold/30 hover:border-gold hover:text-maroon"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search artwork..."
                className="w-full bg-transparent border border-gold/30 rounded-[3px] pl-10 pr-3 py-2.5 font-body text-sm focus:outline-none focus:border-maroon"
              />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="bg-transparent border border-maroon/40 rounded-[3px] px-3 py-2.5 font-body text-sm text-charcoal">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <section className="py-20">
        <div className="container">
          <p className="font-body text-sm text-stone mb-8">Showing {filtered.length} of {artworks.length} artworks</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06}><ProductCard artwork={a} /></Reveal>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center font-display italic text-2xl text-stone py-20">No artworks match your search.</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Gallery;

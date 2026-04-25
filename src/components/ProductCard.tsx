import { Link } from "react-router-dom";
import { ArtworkPlaceholder } from "./ArtworkPlaceholder";
import { Heart, ArrowRight } from "lucide-react";

export interface Artwork {
  id: string;
  title: string;
  category: string;
  size: string;
  medium: string;
  price: string;
  variant?: "maroon" | "saffron" | "indigo" | "gold" | "forest" | "sand";
  image?: string;
}

export const ProductCard = ({ artwork }: { artwork: Artwork }) => {
  return (
    <Link
      to={`/gallery/${artwork.id}`}
      className="group block bg-ivory rounded-xl border border-gold/20 shadow-soft hover:shadow-warm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden relative"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <ArtworkPlaceholder
          variant={artwork.variant}
          badge="Handmade"
          image={artwork.image}
          className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <button
          aria-label="Add to wishlist"
          onClick={(e) => e.preventDefault()}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-ivory/85 backdrop-blur-sm border border-gold/40 flex items-center justify-center text-gold hover:bg-maroon hover:text-ivory transition-colors"
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Slide-up CTA */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-maroon text-ivory text-center py-3 font-body text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2">
          View Artwork <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="p-5">
        <p className="micro-label text-gold mb-1.5">{artwork.category}</p>
        <h3 className="font-display text-[19px] leading-tight text-charcoal group-hover:text-maroon transition-colors duration-500">
          {artwork.title}
        </h3>
        <p className="font-body text-[12px] text-stone mt-1">{artwork.size} · {artwork.medium}</p>
        <div className="mt-3 pt-3 border-t border-gold/15 flex items-baseline justify-between">
          <span className="font-display text-lg text-maroon">{artwork.price}</span>
          <span className="font-body text-[10px] uppercase tracking-[0.18em] text-stone">One of One</span>
        </div>
      </div>
    </Link>
  );
};

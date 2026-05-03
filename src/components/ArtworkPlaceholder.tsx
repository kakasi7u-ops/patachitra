import { cn } from "@/lib/utils";
import { CornerOrnament } from "./Ornaments";

interface ArtworkPlaceholderProps {
  variant?: "maroon" | "saffron" | "indigo" | "gold" | "forest" | "sand";
  badge?: string;
  className?: string;
  showCorners?: boolean;
  caption?: string;
  image?: string;
  alt?: string;
}

const variants: Record<string, string> = {
  maroon: "from-beige via-saffron/40 to-maroon",
  saffron: "from-ivory via-gold/40 to-saffron",
  indigo: "from-beige via-stone/30 to-maroon-deep",
  gold: "from-ivory via-gold-soft to-gold",
  forest: "from-beige via-sage/40 to-stone",
  sand: "from-ivory via-beige to-stone/40",
};

export const ArtworkPlaceholder = ({
  variant = "maroon",
  badge = "Pattachitra",
  className,
  showCorners = true,
  caption,
  image,
  alt,
}: ArtworkPlaceholderProps) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden artwork-frame group cursor-glow",
        !image && `bg-gradient-to-br ${variants[variant]}`,
        className,
      )}
      onMouseMove={handleMouseMove}
    >
      {image && (
        <img
          src={image}
          alt={alt || caption || badge || "Pattachitra artwork"}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover image-hover-effect"
        />
      )}
      {/* Pattern overlay (only on placeholder gradient) */}
      {!image && (
      <svg className="absolute inset-0 w-full h-full opacity-[0.18] mix-blend-overlay" viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`p-${variant}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="14" stroke="hsl(var(--ivory))" strokeWidth="0.6" fill="none" />
            <circle cx="20" cy="20" r="6" stroke="hsl(var(--gold))" strokeWidth="0.5" fill="none" />
            <path d="M20 6 L26 20 L20 34 L14 20 Z" stroke="hsl(var(--ivory))" strokeWidth="0.4" fill="none" />
          </pattern>
        </defs>
        <rect width="200" height="240" fill={`url(#p-${variant})`} />
        {/* Stylized central deity silhouette */}
        <g opacity="0.6" stroke="hsl(var(--ivory))" strokeWidth="1.2" fill="none">
          <circle cx="100" cy="90" r="22" />
          <circle cx="100" cy="90" r="6" fill="hsl(var(--ivory))" />
          <path d="M100 112 L82 180 L118 180 Z" />
          <path d="M70 130 Q100 140 130 130" />
          <path d="M84 170 Q100 162 116 170" />
          <ellipse cx="100" cy="210" rx="40" ry="6" />
        </g>
      </svg>
      )}

      {showCorners && (
        <>
          <CornerOrnament className="absolute top-2 left-2 w-6 h-6" rotate={0} />
          <CornerOrnament className="absolute top-2 right-2 w-6 h-6" rotate={90} />
          <CornerOrnament className="absolute bottom-2 right-2 w-6 h-6" rotate={180} />
          <CornerOrnament className="absolute bottom-2 left-2 w-6 h-6" rotate={270} />
        </>
      )}

      {badge && (
        <span className="absolute top-3 left-3 z-10 bg-ivory/90 text-maroon font-body text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm border border-gold/40">
          {badge}
        </span>
      )}

      {caption && (
        <span className="absolute bottom-3 right-3 z-10 font-display italic text-ivory/90 text-sm">
          {caption}
        </span>
      )}
    </div>
  );
};

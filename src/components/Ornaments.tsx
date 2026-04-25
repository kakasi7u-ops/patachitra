import { cn } from "@/lib/utils";

export const LotusDivider = ({ className }: { className?: string }) => (
  <div className={cn("ornament-divider w-full max-w-md mx-auto py-2", className)}>
    <svg width="32" height="20" viewBox="0 0 32 20" fill="none" className="text-gold flex-shrink-0">
      <path d="M16 2 L20 10 L16 18 L12 10 Z" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.15" />
      <circle cx="16" cy="10" r="1.5" fill="currentColor" />
      <path d="M4 10 L10 10 M22 10 L28 10" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 2" />
    </svg>
  </div>
);

export const PattachitraEye = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={cn("text-gold", className)} fill="none">
    <ellipse cx="20" cy="20" rx="18" ry="10" stroke="currentColor" strokeWidth="0.8" />
    <ellipse cx="20" cy="20" rx="12" ry="6.5" stroke="currentColor" strokeWidth="0.6" fill="currentColor" fillOpacity="0.08" />
    <circle cx="20" cy="20" r="4" fill="currentColor" fillOpacity="0.6" />
    <circle cx="20" cy="20" r="1.4" fill="hsl(var(--ivory))" />
    <path d="M2 20 Q4 16 6 20 M34 20 Q36 16 38 20" stroke="currentColor" strokeWidth="0.6" />
  </svg>
);

export const CornerOrnament = ({ className, rotate = 0 }: { className?: string; rotate?: number }) => (
  <svg
    viewBox="0 0 40 40"
    className={cn("text-gold", className)}
    style={{ transform: `rotate(${rotate}deg)` }}
    fill="none"
  >
    <path d="M2 2 L14 2 M2 2 L2 14" stroke="currentColor" strokeWidth="0.8" />
    <path d="M2 2 Q10 4 12 12" stroke="currentColor" strokeWidth="0.6" />
    <circle cx="6" cy="6" r="1.5" fill="currentColor" fillOpacity="0.6" />
    <path d="M14 2 L18 4 L14 6 Z M2 14 L4 18 L6 14 Z" fill="currentColor" fillOpacity="0.4" />
  </svg>
);

export const PattachitraBorder = ({ className }: { className?: string }) => (
  <svg className={cn("w-full h-4 text-gold", className)} viewBox="0 0 400 16" preserveAspectRatio="none" fill="none">
    <pattern id="patta-border" x="0" y="0" width="20" height="16" patternUnits="userSpaceOnUse">
      <path d="M0 8 L10 2 L20 8 L10 14 Z" stroke="currentColor" strokeWidth="0.5" fill="currentColor" fillOpacity="0.15" />
      <circle cx="10" cy="8" r="1" fill="currentColor" />
    </pattern>
    <rect width="400" height="16" fill="url(#patta-border)" />
  </svg>
);

export const LotusIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={cn("text-gold", className)} fill="none">
    <path d="M16 4 Q12 12 16 20 Q20 12 16 4" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.2" />
    <path d="M6 10 Q10 16 16 20 Q12 14 6 10" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.15" />
    <path d="M26 10 Q22 16 16 20 Q20 14 26 10" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.15" />
    <ellipse cx="16" cy="22" rx="10" ry="2" stroke="currentColor" strokeWidth="0.6" />
    <circle cx="16" cy="14" r="1.5" fill="currentColor" />
  </svg>
);

import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PattachitraEye } from "./Ornaments";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/heritage", label: "Heritage" },
  { to: "/artists", label: "Artists" },
  { to: "/custom-order", label: "Custom Order" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/92 backdrop-blur-md border-b border-gold/25 shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between py-4 lg:py-5">
        <Link to="/" className="flex items-center gap-3 group">
          <PattachitraEye className="w-9 h-7 transition-transform duration-500 group-hover:scale-110" />
          <div className="leading-none">
            <div className="font-display text-2xl tracking-wide text-charcoal">Odisha India Craft(OIC)</div>
            <div className="micro-label text-[9px] mt-0.5">Est. Puri, Odisha</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative font-body text-[13px] uppercase tracking-[0.14em] py-2 transition-colors",
                  isActive ? "text-maroon" : "text-charcoal/80 hover:text-maroon"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={cn(
                      "absolute left-0 -bottom-0.5 h-[2px] bg-gold transition-transform duration-500 origin-left w-full",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="gold-shimmer inline-flex items-center bg-maroon text-ivory font-body text-[12px] uppercase tracking-[0.15em] px-6 py-3 rounded-[3px] border border-transparent hover:border-gold transition-all"
          >
            Enquire Now
          </Link>
        </div>

        <button
          className="lg:hidden text-charcoal p-2"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity duration-500",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-charcoal/40" onClick={() => setOpen(false)} />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[85%] max-w-sm bg-ivory shadow-deep transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex justify-between items-center p-6 border-b border-gold/20">
            <span className="font-display text-xl text-maroon">Odisha India Craft(OIC)</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="w-6 h-6 text-charcoal" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-7">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "font-display text-3xl transition-colors",
                    isActive ? "text-maroon italic" : "text-charcoal"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-4 bg-maroon text-ivory font-body text-xs uppercase tracking-[0.18em] px-8 py-3 rounded-[3px]"
            >
              Enquire Now
            </Link>
          </nav>
          <div className="p-6 text-center micro-label">Made with devotion in Odisha</div>
        </div>
      </div>
    </header>
  );
};

import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { LotusIcon, PattachitraBorder } from "./Ornaments";

export const Footer = () => {
  return (
    <footer className="bg-[hsl(22_50%_10%)] text-ivory/85 mt-32">
      <PattachitraBorder className="text-gold opacity-25" />

      <div className="container py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <LotusIcon className="w-8 h-8" />
            <span className="font-display text-2xl text-ivory">Odisha India Craft(OIC)</span>
          </div>
          <p className="font-body text-sm leading-[1.85] text-ivory/70 mb-3">
            Authentic Pattachitra paintings handcrafted by master Chitrakara artisans of Puri, carrying centuries of devotion into your home.
          </p>
          <p className="font-display italic text-gold/90 text-sm mb-6">Established in Puri, Odisha</p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="micro-label text-gold mb-5">Quick Links</h4>
          <ul className="space-y-3 font-body text-sm">
            {[
              ["/", "Home"], ["/gallery", "Gallery"], ["/heritage", "Heritage"],
              ["/artists", "Artists"], ["/custom-order", "Custom Order"], ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="micro-label text-gold mb-5">Art Categories</h4>
          <ul className="space-y-3 font-body text-sm">
            {["Jagannath Pattachitra", "Krishna Leela", "Ramayana", "Dashavatar", "Temple Ritual", "Custom Paintings"].map((c) => (
              <li key={c}><Link to="/gallery" className="hover:text-gold transition-colors">{c}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="micro-label text-gold mb-5">Newsletter</h4>
          <p className="font-body text-sm text-ivory/70 mb-4 leading-[1.85]">
            Receive stories of art, culture, and new collections.
          </p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-ivory/10 border border-gold/30 px-4 py-3 text-sm font-body text-ivory placeholder:text-ivory/40 rounded-l-[3px] focus:outline-none focus:border-gold"
            />
            <button className="bg-gold text-charcoal font-body text-xs uppercase tracking-[0.15em] px-5 rounded-r-[3px] hover:bg-gold-soft transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-[11px] text-ivory/50 mt-3">We send only what matters. No spam.</p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container py-6 flex flex-col md:flex-row gap-3 items-center justify-between text-[12px] text-ivory/60 font-body">
          <p>© 2025 Odisha India Craft(OIC). All artworks are original and handcrafted.</p>
          <p className="font-display italic text-gold/80">Made with devotion in Odisha, India</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

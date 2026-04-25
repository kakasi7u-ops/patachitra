import { Link } from "react-router-dom";
import { LotusDivider } from "@/components/Ornaments";

const NotFound = () => (
  <section className="container py-32 text-center">
    <p className="micro-label text-gold mb-4">404</p>
    <h1 className="font-display text-[60px] md:text-[80px] text-charcoal italic">Page Not Found</h1>
    <p className="font-body text-stone mt-6 max-w-md mx-auto">The path you seek has not yet been painted. Let us return you to the gallery.</p>
    <LotusDivider className="my-10" />
    <Link to="/" className="gold-shimmer inline-block bg-maroon text-ivory font-body text-[13px] uppercase tracking-[0.15em] px-8 py-4 rounded-[3px]">Return Home</Link>
  </section>
);

export default NotFound;

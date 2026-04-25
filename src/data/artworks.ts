import type { Artwork } from "@/components/ProductCard";
import imgJagannath from "@/assets/art-jagannath.jpg";
import imgKrishna from "@/assets/art-krishna.jpg";
import imgTree from "@/assets/art-tree-of-life.jpg";
import imgRamayana from "@/assets/art-ramayana.jpg";
import imgMahabharata from "@/assets/art-mahabharata.jpg";
import imgRadhaKrishna from "@/assets/art-radha-krishna.jpg";
import imgDashavatar from "@/assets/art-dashavatar.jpg";
import imgTempleRitual from "@/assets/art-temple-ritual.jpg";

export const artworks: Artwork[] = [
  {
    id: "lord-jagannath-divine",
    title: "Lord Jagannath Divine Pattachitra",
    category: "Jagannath Pattachitra",
    size: "18 × 24 inches",
    medium: "Mineral pigments on cotton",
    price: "₹18,500",
    variant: "maroon",
    image: imgJagannath,
  },
  {
    id: "krishna-leela-traditional",
    title: "Krishna Leela Traditional Painting",
    category: "Krishna Leela",
    size: "12 × 16 inches",
    medium: "Natural stone colors",
    price: "₹12,800",
    variant: "saffron",
    image: imgKrishna,
  },
  {
    id: "tree-of-life",
    title: "Tree of Life Pattachitra",
    category: "Sacred Nature",
    size: "16 × 20 inches",
    medium: "Earth pigments",
    price: "₹15,200",
    variant: "forest",
    image: imgTree,
  },
  {
    id: "ramayana-scroll",
    title: "Ramayana Scroll Artwork",
    category: "Ramayana",
    size: "10 × 36 inches (scroll)",
    medium: "Hand-ground natural colors",
    price: "₹22,000",
    variant: "gold",
    image: imgRamayana,
  },
  {
    id: "mahabharata-war",
    title: "Mahabharata War Scene Painting",
    category: "Mahabharata",
    size: "24 × 32 inches",
    medium: "Mineral pigments",
    price: "₹35,000",
    variant: "indigo",
    image: imgMahabharata,
  },
  {
    id: "radha-krishna-devotional",
    title: "Radha Krishna Devotional Art",
    category: "Krishna Leela",
    size: "14 × 18 inches",
    medium: "Natural colors",
    price: "₹13,500",
    variant: "saffron",
    image: imgRadhaKrishna,
  },
  {
    id: "dashavatar-classical",
    title: "Dashavatar Classical Painting",
    category: "Dashavatar",
    size: "20 × 28 inches",
    medium: "Traditional stone pigments",
    price: "₹28,500",
    variant: "maroon",
    image: imgDashavatar,
  },
  {
    id: "temple-ritual-pattachitra",
    title: "Temple Ritual Pattachitra",
    category: "Temple Ritual",
    size: "16 × 22 inches",
    medium: "Mineral colors",
    price: "₹17,000",
    variant: "sand",
    image: imgTempleRitual,
  },
];

export const categories = [
  "All",
  "Jagannath",
  "Krishna Leela",
  "Ramayana",
  "Dashavatar",
  "Temple Ritual",
  "Tree of Life",
  "Custom",
];

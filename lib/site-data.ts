import type { LucideIcon } from "lucide-react";
import {
  Brush,
  Flower2,
  Gem,
  HeartHandshake,
  Sparkles,
  WandSparkles
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" }
];

export const services: Array<{
  title: string;
  category: string;
  description: string;
  price: string;
  duration: string;
  icon: LucideIcon;
}> = [
  {
    title: "Signature Skin Ritual",
    category: "Skin Care",
    description: "Deep cleansing, sculpting massage, hydration layering, and post-treatment glow protocol.",
    price: "From 650 MAD",
    duration: "75 min",
    icon: Flower2
  },
  {
    title: "Peeling & Microneedling",
    category: "Advanced Care",
    description: "Texture-refining treatment plan designed to brighten, smooth, and renew with visible precision.",
    price: "From 1,200 MAD",
    duration: "90 min",
    icon: Sparkles
  },
  {
    title: "Editorial Makeup",
    category: "Makeup",
    description: "Soft luxury complexion, sculpted eyes, and camera-ready finish for events and brand shoots.",
    price: "From 700 MAD",
    duration: "60 min",
    icon: Brush
  },
  {
    title: "Bridal Signature",
    category: "Bridal",
    description: "A tailored bridal beauty experience including trial consultation and day-of perfection.",
    price: "Custom quote",
    duration: "Half day",
    icon: Gem
  },
  {
    title: "Lashes & Brows",
    category: "Eye Beauty",
    description: "Lash lifts, brow architecture, and detail-led enhancements for polished everyday elegance.",
    price: "From 350 MAD",
    duration: "45 min",
    icon: WandSparkles
  },
  {
    title: "Candylips Glow",
    category: "Skincare Treatments",
    description: "Lip tint refinement with a natural soft-focus effect that restores freshness and balance.",
    price: "From 900 MAD",
    duration: "60 min",
    icon: HeartHandshake
  }
];

export const testimonials = [
  {
    name: "Salma E.",
    title: "Bride, Marrakech",
    quote:
      "Majlys Beauty gave me the exact balance I wanted: refined, luminous, and deeply elegant without ever looking overdone."
  },
  {
    name: "Ines R.",
    title: "Event Client",
    quote:
      "The makeup held beautifully all evening and the finish looked expensive in person and in every photo."
  },
  {
    name: "Sofia B.",
    title: "Editorial Shoot",
    quote:
      "There is real artistry here. Every detail, from skin prep to the final touch, felt considered and luxurious."
  }
];

export const values = [
  {
    title: "Luxury, Without Noise",
    description: "Everything is refined around calm, tactility, and visibly elevated execution."
  },
  {
    title: "Expert Hands",
    description: "Techniques are selected for precision, longevity, and natural enhancement."
  },
  {
    title: "Moroccan Elegance",
    description: "Warm hospitality, gold-toned richness, and a sense of place shaped by Marrakech."
  }
];

export const galleryImages = [
  {
    src: "/media/hero-bride.jpg",
    alt: "Bridal portrait with traditional styling",
    caption: "Bridal glow with ceremonial elegance"
  },
  {
    src: "/media/gold-portrait.jpg",
    alt: "Golden editorial makeup portrait",
    caption: "Gold-lit editorial finish"
  },
  {
    src: "/media/guess-editorial.jpg",
    alt: "Runway makeup portrait",
    caption: "Runway polish for fashion moments"
  },
  {
    src: "/media/ines-portrait.jpg",
    alt: "Soft event makeup portrait",
    caption: "Soft sculpted makeup for events"
  },
  {
    src: "/media/sofia-soft.jpg",
    alt: "Luxury guest makeup portrait",
    caption: "Guest beauty with a soft-focus finish"
  }
];

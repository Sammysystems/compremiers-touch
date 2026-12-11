import { ServiceItem, ReviewItem, GalleryItem, FaqItem, PriceListItem } from '../types';

export const BUSINESS_INFO = {
  name: "COMPREMIER'S TOUCH",
  legalName: "Compremier's Touch Beauty Studio",
  descriptor: "Bridal Hair ┬╖ Braids ┬╖ Wig Revamp & Styling ┬╖ Locs",
  businessType: "Hair artistry and beauty studio",
  tagline: "Look unique with your hair.",
  owner: "Comfort Obot",
  phone: "0708 303 9399",
  phoneFormatted: "+234 708 303 9399",
  phoneTel: "tel:+2347083039399",
  whatsappUrl: "https://wa.me/2347083039399?text=Hi%20Compremier's%20Touch%2C%20I'd%20like%20to%20book%20an%20appointment.",
  address: "6 Effiong Ukpong St, Uyo 520103, Akwa Ibom, Nigeria",
  city: "Uyo, Akwa Ibom",
  googleRating: "4.8",
  googleReviewsCount: 50,
  hours: "Monday - Friday: 9:00 AM - 5:00 PM | Saturday: 10:00 AM - 5:00 PM | Sunday: Closed",
  todayStatus: "Open for appointments",
  delivery: "Nationwide hair and wig delivery available",
  specialties: ["Bridal Hair Styling", "Braids", "Wig Revamp & Styling", "Loc Styling", "General Hair Styling"]
};

// Curated high-resolution authentic photography of Black women featuring hair artistry:
// Clean natural lighting, editorial framing, zero AI gloss
export const IMAGES = {
  // Hero: Crystal-clear high-resolution editorial close-up of a Black bride's veil (verified)
  hero: "https://images.unsplash.com/photo-1707192323284-9a39208ff20d?auto=format&fit=crop&w=1600&q=95",

  // Salon / craft: client being styled by a professional (verified)
  salonCraft: "https://images.unsplash.com/photo-1672788725446-c303ec2b318e?auto=format&fit=crop&w=1400&q=95",

  // Hands at work / hair parting & styling
  handsCraft: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=1200&q=95",

  // Bridal hair collection (Ultra HD, verified)
  bridalPrimary: "https://images.unsplash.com/photo-1707192323284-9a39208ff20d?auto=format&fit=crop&w=1400&q=95",
  bridalSecondary: "https://images.unsplash.com/photo-1664645534653-b4b8b6473cb2?auto=format&fit=crop&w=1400&q=95",
  bridalVeil: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=95",

  // Braids & Twists collection (Ultra HD, verified)
  braidsPrimary: "https://images.unsplash.com/photo-1644152993066-9b9ee687930d?auto=format&fit=crop&w=1400&q=95",
  braidsKnotless: "https://images.unsplash.com/photo-1726775027541-74bab6fd04fa?auto=format&fit=crop&w=1400&q=95",
  braidsEditorial: "https://images.unsplash.com/photo-1767249615394-c2f36d563a2d?auto=format&fit=crop&w=1400&q=95",

  // Wig Revamp & Installation (Ultra HD)
  wigBefore: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=95",
  wigAfter: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=1200&q=95",
  wigSilkMelt: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1400&q=95",
  wigStudio: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=95",

  // Locs & Natural Hair (Ultra HD, verified)
  locsPrimary: "https://images.unsplash.com/photo-1755705098259-172041d16a1a?auto=format&fit=crop&w=1400&q=95",
  locsDetailed: "https://images.unsplash.com/photo-1632354548400-2f86c8ab291f?auto=format&fit=crop&w=1400&q=95",

  // Atmosphere & studio mood (Ultra HD)
  studioAtmosphere: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1600&q=95",
  lifestyleStillLife: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=95",
  salonInteriorArch: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1600&q=95",
  founderPortrait: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=95",
  ctaBanner: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1800&q=95",

  // Client proof avatars (sharp)
  avatar1: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=90",
  avatar2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&h=240&q=90",
  avatar3: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=240&h=240&q=90"
};

// Local-first brand photography: any real brand image under src/assets/ matching
// the requested filename wins over the stock Unsplash fallback (services, gallery).
const localShots = import.meta.glob('/src/assets/*/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export function localShot(name: string): string | undefined {
  const wanted = name.toLowerCase();
  const hit = Object.keys(localShots).find(
    (path) => path.split('/').pop()?.toLowerCase() === wanted
  );
  return hit ? (localShots[hit] as string) : undefined;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    reviewerName: "Nsikan Akpan",
    rating: 5.0,
    location: "Uyo, Akwa Ibom",
    quote: "Compremier's hands are gifted. She makes the most beautiful braids you'll see in the city of Uyo, her creativity is topnotch.",
    highlight: "Creativity is topnotch",
    serviceMentioned: "Braids & Hair Artistry",
    verified: true
  },
  {
    id: "rev-2",
    reviewerName: "Afoma Obiakor",
    rating: 5.0,
    location: "Lagos / Uyo Client",
    quote: "Had the best braids I've had in a while. Then took 4 wigs for revamping. The wigs, including one I wasn't sure could be revived, were delivered to me in Lagos looking as good as new.",
    highlight: "Delivered to Lagos looking as good as new",
    serviceMentioned: "Wig Revamping & Braids",
    verified: true
  },
  {
    id: "rev-3",
    reviewerName: "Bridget David",
    rating: 5.0,
    location: "Uyo, Akwa Ibom",
    quote: "The best plug for any kind of braids in Uyo. It's either Compremier's Touch or no other braider.",
    highlight: "Either Compremier's Touch or no other",
    serviceMentioned: "Precision Braids",
    verified: true
  },
  {
    id: "rev-4",
    reviewerName: "Verified Client",
    rating: 5.0,
    location: "Uyo, Akwa Ibom",
    quote: "Bridal hair styling and wig revamp done with sheer patience and precision. She takes time to listen to what suits your face shape and personal style.",
    highlight: "Patience, precision and a clean finish",
    serviceMentioned: "Bridal Styling & Wig Care",
    verified: true
  },
  {
    id: "rev-5",
    reviewerName: "Ekaette Udoh",
    rating: 5.0,
    location: "Ewet Housing, Uyo",
    quote: "Her French curl and goddess braids are so lightweight and scalp-friendly. No post-braiding headaches, neat parting that lasted over 6 weeks.",
    highlight: "Lightweight and scalp-friendly",
    serviceMentioned: "Goddess & French Curl Braids",
    verified: true
  },
  {
    id: "rev-6",
    reviewerName: "Idara Bassey",
    rating: 5.0,
    location: "Shelter Afrique, Uyo",
    quote: "She revived my human hair lace frontal wig after another salon ruined the curl pattern. She treated the hair and restored the silk luster completely.",
    highlight: "Restored silk luster completely",
    serviceMentioned: "Lace Frontal Revival",
    verified: true
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "bridal-styling",
    category: "bridal",
    name: "Bridal Hair Styling",
    tagline: "Bridal styling, trials, and finishing that holds up through the day.",
    description: "From traditional weddings to white weddings and civil ceremonies, we create bridal looks that suit your face, your outfit, and the kind of day you are having.",
    details: [
      "Bridal consultation and style planning",
      "Hair preparation and conditioning before styling",
      "Bridal trial session available before the wedding day",
      "Veil, crown, and accessory placement",
      "On-the-day support by arrangement"
    ],
    duration: "By appointment",
    pricingNote: "From ?100,000 (bespoke bridal styling)",
    imageUrl: localShot('craft-bridal.jpg') ?? IMAGES.bridalPrimary,
    featured: true
  },,
  {
    id: "braids-twists",
    category: "braids",
    name: "Braids & Twists",
    tagline: "Neat braids and twists, made to sit well and last.",
    description: "From knotless braids to twists and cornrows, we focus on clean parting, neat finishing, and styles that feel comfortable from the start.",
    details: [
      "Knotless braids and feed-in styles",
      "Coco and micro twists",
      "Kinky extension twists",
      "Ghana weaving, stitch cornrows, and all-back styles",
      "Neat parting and a comfortable finish"
    ],
    duration: "4 - 6 hours",
    pricingNote: "From ?6,000 (in-studio)",
    imageUrl: localShot('craft-braids.jpg') ?? IMAGES.braidsPrimary,
    featured: false
  },,
  {
    id: "wig-revamp-install",
    category: "wigs",
    name: "Wig Revamp & Styling",
    tagline: "Wash, revive, restyle, and get your wig looking good again.",
    description: "If your wig needs a refresh, we can wash, treat, restyle, and bring it back to a clean, wearable finish. We also handle custom wig construction and styling.",
    details: [
      "Wig wash and revamp",
      "Wig restyling, curling, or straightening",
      "Custom wig construction (wigging)",
      "Styling for a clean, natural finish",
      "Pickup and delivery available for wig orders"
    ],
    duration: "Revamp: 3 - 4 days | Styling: 45 - 60 mins",
    pricingNote: "From ?8,000 (revamp)",
    imageUrl: localShot('craft-wigs.jpg') ?? IMAGES.wigSilkMelt,
    featured: false
  },,
  {
    id: "locs-styling",
    category: "locs",
    name: "Locs",
    tagline: "Starter locs, retwists, and neat loc styling.",
    description: "Whether you are starting locs or maintaining mature ones, we handle starter locs, retwists, and styling with care for your scalp and the health of your hair.",
    details: [
      "Starter locs and sectioning",
      "Loc retwist and maintenance",
      "Loc styling for everyday or events",
      "Care advice for healthy loc growth"
    ],
    duration: "2 - 3.5 hours",
    pricingNote: "From ?20,000 (starter locs)",
    imageUrl: localShot('craft-locs.jpg') ?? IMAGES.locsPrimary,
    featured: false
  },,
  {
    id: "hair-care-treatments",
    category: "care",
    name: "Natural Hair & Maintenance",
    tagline: "Simple care that keeps your natural hair in good shape.",
    description: "Good styling starts with healthy hair. We offer simple maintenance and natural hair care to keep your hair clean, neat, and ready for your next style.",
    details: [
      "Relaxing and natural hair care",
      "Silk press and neat finishing",
      "Hair treatments and maintenance",
      "Trim, wash, and style care",
      "Scalp-friendly handling"
    ],
    duration: "45 - 90 mins",
    pricingNote: "From ?2,500 (in-studio)",
    imageUrl: localShot('craft-care.jpg') ?? IMAGES.handsCraft,
    featured: false
  },,
  {
    id: "bespoke-addons",
    category: "addons",
    name: "Home Service & Special Requests",
    tagline: "Home service in Uyo and selected areas, plus nationwide wig delivery.",
    description: "Need us to come to you, or want your wig handled without coming in twice? We offer home service in Uyo and selected surrounding areas, and we deliver wigs nationwide.",
    details: [
      "Home service within Uyo and selected surrounding areas",
      "Nationwide wig delivery",
      "Children's hair styling",
      "Bridal and event styling by arrangement"
    ],
    duration: "By arrangement",
    pricingNote: "Home service rates vary by location",
    imageUrl: localShot('craft-addons.jpg') ?? IMAGES.salonCraft,
    featured: false
  }

];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Editorial Bridal Veil & Ceremony Hair",
    category: "bridal",
    categoryLabel: "Bridal",
    imageUrl: localShot('hero-1.jpg') ?? "https://images.unsplash.com/photo-1707192323284-9a39208ff20d?auto=format&fit=crop&w=1400&q=95",
    description: "Regal bridal styling designed for an Akwa Ibom white wedding ceremony.",
    aspectRatio: "tall"
  },
  {
    id: "gal-2",
    title: "Waist-Length Knotless Braids with Fine Parting",
    category: "braids",
    categoryLabel: "Braids",
    imageUrl: localShot('craft-braids.jpg') ?? "https://images.unsplash.com/photo-1644152993066-9b9ee687930d?auto=format&fit=crop&w=1400&q=95",
    description: "Tension-free knotless braids with pristine grid parts and curled ends.",
    aspectRatio: "wide"
  },
  {
    id: "gal-3",
    title: "Bone Straight Wig Revamp & HD Lace Melt",
    category: "wigs",
    categoryLabel: "Wigs",
    imageUrl: localShot('craft-wigs.jpg') ?? "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1400&q=95",
    description: "Restored human hair frontal wig treated with silk protein and melted lace.",
    aspectRatio: "tall"
  },
  {
    id: "gal-4",
    title: "Refined Interlocked Locs Up-Do",
    category: "locs",
    categoryLabel: "Locs",
    imageUrl: localShot('craft-locs.jpg') ?? "https://images.unsplash.com/photo-1755705098259-172041d16a1a?auto=format&fit=crop&w=1400&q=95",
    description: "Neat retwist and architectural barrel rolls for a formal evening event.",
    aspectRatio: "square"
  },
  {
    id: "gal-5",
    title: "Traditional Nigerian Bridal Hair Artistry",
    category: "bridal",
    categoryLabel: "Bridal",
    imageUrl: localShot('work-3.jpg') ?? "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=95",
    description: "Intricately detailed bridal styling complementary to traditional coral beads.",
    aspectRatio: "square"
  },
  {
    id: "gal-6",
    title: "Goddess Bohemian Braids with Human Hair Curls",
    category: "braids",
    categoryLabel: "Braids",
    imageUrl: localShot('work-4.jpg') ?? "https://images.unsplash.com/photo-1726775027541-74bab6fd04fa?auto=format&fit=crop&w=1400&q=95",
    description: "Airy, soft goddess braids with lightweight curls and natural bounce.",
    aspectRatio: "tall"
  },
  {
    id: "gal-7",
    title: "Revamped Bob Lace Frontal Transformation",
    category: "wigs",
    categoryLabel: "Wigs",
    imageUrl: localShot('work-5.jpg') ?? "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=1400&q=95",
    description: "Reshaped and trimmed asymmetrical bob wig with bleached knots.",
    aspectRatio: "wide"
  },
  {
    id: "gal-8",
    title: "Natural Textured Loc Retwist & Crown Detail",
    category: "locs",
    categoryLabel: "Locs",
    imageUrl: localShot('work-6.jpg') ?? "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1400&q=95",
    description: "Clean scalp lines and healthy, nourished locs with organic oils.",
    aspectRatio: "tall"
  },
  {
    id: "gal-9",
    title: "Editorial Bridal Veil Placement",
    category: "bridal",
    categoryLabel: "Bridal",
    imageUrl: localShot('hero-3.jpg') ?? "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=95",
    description: "Secure veil attachment on sculpted hair, with a hair vine option for bridal movement.",
    aspectRatio: "wide"
  },
  {
    id: "gal-10",
    title: "French Curls & Bohemian Goddess Styling",
    category: "braids",
    categoryLabel: "Braids",
    imageUrl: localShot('work-7.jpg') ?? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=95",
    description: "Silky, lightweight curls with natural root graduation and parting symmetry.",
    aspectRatio: "tall"
  },
  {
    id: "gal-11",
    title: "Luxury Silk Press & High-Gloss Finish",
    category: "wigs",
    categoryLabel: "Wigs",
    imageUrl: localShot('work-8.jpg') ?? "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=95",
    description: "Precision thermal smoothing with natural movement and split-end sealing.",
    aspectRatio: "tall"
  },
  {
    id: "gal-12",
    title: "Sculpted Natural Loc Barrel Twist",
    category: "locs",
    categoryLabel: "Locs",
    imageUrl: localShot('hero-2.jpg') ?? "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=1400&q=95",
    description: "Neat, tension-controlled interlocking and natural hair nourishment.",
    aspectRatio: "square"
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "Consult",
    summary: "Tell us what you want, what you need and what the occasion calls for.",
    detail: "We explore your desired aesthetic, assess your hair's current texture or wig condition, and align on the exact finish you envision."
  },
  {
    step: "02",
    name: "Craft",
    summary: "Your style is created carefully, with attention to detail from start to finish.",
    detail: "Every braid parting is measured, every loc retwist uses gentle tension, and every lace is plucked knot by knot."
  },
  {
    step: "03",
    name: "Reveal",
    summary: "Leave with a finished look designed to feel like you.",
    detail: "Step out with clean aftercare guidance so you know exactly how to keep the style fresh for weeks."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-booking-1",
    category: "booking",
    categoryLabel: "Booking",
    question: "How far in advance should I book?",
    answer: "For bridal bookings, it is best to book 4 to 8 weeks ahead so we can plan your style and schedule a trial if you need one. For braids, wig revamp, locs, and other appointments, booking 3 to 7 days ahead is usually enough."
  },
  {
    id: "faq-booking-2",
    category: "booking",
    categoryLabel: "Booking",
    question: "Do I need to pay a deposit?",
    answer: "Yes. A 50% deposit is required to secure an in-studio appointment. For bridal bookings, a 70% deposit is required. The remaining balance is paid after your service is completed."
  },
  {
    id: "faq-booking-3",
    category: "booking",
    categoryLabel: "Booking",
    question: "Do you offer home service?",
    answer: "Yes. We offer home service in Uyo and selected surrounding areas. Home service rates vary by location, so send us a message on WhatsApp and we will confirm the price for your area."
  },
  {
    id: "faq-prep-1",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "How should I prepare for my appointment?",
    answer: "Please come with your hair clean, detangled, and dry. If you need wash or prep added to your appointment, let us know when booking so we can plan the time."
  },
  {
    id: "faq-prep-2",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "How long does a wig revamp take?",
    answer: "Wig revamp usually takes 3 to 4 working days, depending on the style and condition of the wig. If you need it for a specific date, tell us early so we can confirm timing."
  },
  {
    id: "faq-prep-3",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "Should I bring my own hair extensions?",
    answer: "You can bring your own extensions, or ask us what is needed for your chosen style before your appointment."
  },
  {
    id: "faq-policy-1",
    category: "policies",
    categoryLabel: "Policies",
    question: "Can I reschedule my appointment?",
    answer: "Yes. Please let us know at least 24 hours before your appointment so we can help you reschedule."
  },
  {
    id: "faq-policy-2",
    category: "policies",
    categoryLabel: "Policies",
    question: "What if I come late?",
    answer: "Please try to come on time so we can give your hair the attention it needs. If you will be late, send us a message on WhatsApp."
  },
  {
    id: "faq-policy-3",
    category: "policies",
    categoryLabel: "Policies",
    question: "Do you deliver wigs outside Uyo?",
    answer: "Yes. We offer nationwide hair and wig delivery. Send us a message to confirm delivery details and timing."
  }
];

export const OFFICIAL_PRICE_LIST: PriceListItem[] = [
  // 1. BRAIDS & TWISTS
  {
    id: "knotless-braids",
    name: "Knotless Braids",
    category: "braids",
    categoryLabel: "Braids & Twists",
    salonPrice: 10000,
    homePrice: 20000,
    homeAvailable: true,
    badge: "Studio Signature",
    duration: "4 - 5 hrs",
    description: "Seamless, weightless knotless braiding crafted directly from the scalp for zero tension and natural movement."
  },
  {
    id: "regular-long-braids",
    name: "Regular Braids / Twists (Long)",
    category: "braids",
    categoryLabel: "Braids & Twists",
    salonPrice: 8000,
    homePrice: 15000,
    homeAvailable: true,
    duration: "4 hrs",
    description: "Traditional parted box braids or long twists finished cleanly to waist or mid-back length with sealed tips."
  },
  {
    id: "coco-micro-twist-long",
    name: "Coco / Micro Twist (Long)",
    category: "braids",
    categoryLabel: "Braids & Twists",
    salonPrice: 12000,
    homePrice: 22000,
    homeAvailable: true,
    badge: "Trending",
    duration: "5 - 6 hrs",
    description: "Ultra-fine, high-density bohemian micro twists with extraordinary longevity and featherweight drape."
  },
  {
    id: "coco-micro-twist-short",
    name: "Coco / Micro Twist (Short)",
    category: "braids",
    categoryLabel: "Braids & Twists",
    salonPrice: 10000,
    homePrice: 18000,
    homeAvailable: true,
    duration: "4 hrs",
    description: "Chic shoulder or collarbone length micro twists offering versatile daily styling and easy maintenance."
  },
  {
    id: "kinky-extension-twist",
    name: "Kinky Extension Twist",
    category: "braids",
    categoryLabel: "Braids & Twists",
    salonPrice: 8000,
    homePrice: 15000,
    homeAvailable: true,
    duration: "3.5 - 4 hrs",
    description: "Full-bodied, textured Afro-kinky twist artistry that mimics natural hair texture with rich volume."
  },

  // 2. GHANA WEAVING & PRECISION CORNROWS
  {
    id: "ghana-weaving-shuku",
    name: "Ghana Weaving (Shuku)",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 8000,
    homePrice: 15000,
    homeAvailable: true,
    badge: "High Glam",
    duration: "2.5 - 3 hrs",
    description: "Regal crown-centered high ponytail cornrows sculpted with gradual feed-in extensions and smooth edges."
  },
  {
    id: "ghana-weaving-all-back",
    name: "Ghana Weaving (All-Back)",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 6000,
    homePrice: 12000,
    homeAvailable: true,
    duration: "2 - 2.5 hrs",
    description: "Sleek, symmetrical feed-in cornrows directed back toward the nape with micro-calibrated parting lines."
  },
  {
    id: "stitch-cornrow",
    name: "Stitch Cornrow",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 4000,
    homePrice: 10000,
    homeAvailable: true,
    badge: "Precision Craft",
    duration: "1.5 - 2 hrs",
    description: "Sharp, clean stitch lines with neat edges and a smooth finish."
  },
  {
    id: "all-back-classic",
    name: "Classic All-Back",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 2000,
    homeAvailable: false,
    duration: "45 mins",
    description: "Clean, flat foundational scalp braids tailored for under-wig prep or protective natural hair rest."
  },
  {
    id: "didi-hairdo",
    name: "Didi Hairdo (Inverted Weaving)",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 2000,
    homeAvailable: false,
    duration: "1 hr",
    description: "Traditional Nigerian inverted under-cornrows designed to stimulate hair follicles and promote length retention."
  },

  // 3. WIGS & REVAMPING
  {
    id: "wig-revamp",
    name: "Wig Revamp & Restoration",
    category: "wigs",
    categoryLabel: "Wigs & Styling",
    salonPrice: 10000,
    homeAvailable: false,
    badge: "Client Favorite",
    duration: "3 - 4 days",
    description: "Wash, treatment, restyling, and a clean finish to bring your wig back to life."
  },
  {
    id: "wigging-construction",
    name: "Wigging (Custom Construction)",
    category: "wigs",
    categoryLabel: "Wigs & Styling",
    salonPrice: 6000,
    homeAvailable: false,
    duration: "2 - 3 days",
    description: "Bespoke machine or hand-sewn wig making mapped to your exact head measurements with secure fit."
  },
  {
    id: "wig-curling",
    name: "Wig Thermal Curling",
    category: "wigs",
    categoryLabel: "Wigs & Styling",
    salonPrice: 3500,
    genPrice: 5000,
    electricityPrice: 3500,
    homeAvailable: false,
    duration: "1 hr",
    description: "High-definition barrel or wand curls with thermal heat shield, bounce memory, and flexible hold spray."
  },
  {
    id: "wig-straightening",
    name: "Wig Straightening",
    category: "wigs",
    categoryLabel: "Wigs & Styling",
    salonPrice: 2500,
    genPrice: 3500,
    electricityPrice: 2500,
    homeAvailable: false,
    duration: "45 mins",
    description: "Straightening for a smooth, sleek finish. Generator and electric power rates shown."
  },

  // 4. NATURAL HAIR & LOC ARTISTRY
  {
    id: "beginners-locs",
    name: "Beginners Locs (Starter Locs)",
    category: "natural",
    categoryLabel: "Natural Hair & Locs",
    salonPrice: 20000,
    homePrice: 35000,
    homeAvailable: true,
    badge: "Artisan Specialty",
    duration: "3 - 4 hrs",
    description: "Geometric grid parting, comb coil or two-strand twist foundation with organic locking butter and scalp prep."
  },
  {
    id: "natural-hair-twist",
    name: "Natural Hair Twist",
    category: "natural",
    categoryLabel: "Natural Hair & Locs",
    salonPrice: 2000,
    homePrice: 5000,
    homeAvailable: true,
    duration: "1 - 1.5 hrs",
    description: "Defined two-strand twists styled purely on natural virgin hair with nourishing botanical moisturizers."
  },
  {
    id: "ponytail-natural-hair",
    name: "Ponytail for Natural Hair",
    category: "natural",
    categoryLabel: "Natural Hair & Locs",
    salonPrice: 5000,
    homePrice: 12000,
    homeAvailable: true,
    badge: "Editorial Sleek",
    duration: "1.5 - 2 hrs",
    description: "Glass-sleek molding of natural hair into a high or low bun, followed by seamless extension wrapping."
  },
  {
    id: "ponytail-standard",
    name: "Classic Sleek Ponytail",
    category: "natural",
    categoryLabel: "Natural Hair & Locs",
    salonPrice: 5000,
    homeAvailable: false,
    duration: "1 hr",
    description: "A neat, sleek ponytail with a clean finish."
  },
  {
    id: "crochet-installation",
    name: "Crochet Installation",
    category: "natural",
    categoryLabel: "Natural Hair & Locs",
    salonPrice: 5000,
    homePrice: 12000,
    homeAvailable: true,
    duration: "2 - 2.5 hrs",
    description: "Cornrow foundation with seamless latch-hook crochet installation of pre-braided, twisted, or curl extensions."
  },

  // 5. BRIDAL & HIGH OCCASION
  {
    id: "bridal-hair-artistry",
    name: "Bespoke Bridal Hair Styling",
    category: "bridal",
    categoryLabel: "Bridal Artistry",
    salonPrice: 50000,
    homePrice: 60000,
    homeAvailable: true,
    badge: "Signature Bridal",
    duration: "Full Consultation + Event Care",
    description: "Complete bridal hair experience including trial preview, luxury accessories anchoring, veil placement, and all-day stability."
  },

  // 6. HAIR TREATMENTS & WASH (HEAT / POWER OPTIONS)
  {
    id: "hair-relaxing-drying",
    name: "Hair Relaxing & Drying",
    category: "treatments",
    categoryLabel: "Care & Treatments",
    salonPrice: 2000,
    genPrice: 3000,
    electricityPrice: 2000,
    homeAvailable: false,
    duration: "1.5 hrs",
    description: "Gentle chemical relaxer application, scalp protective neutralizing shampoo, moisture mask, and hooded drying."
  },
  {
    id: "wash-and-dry",
    name: "Clarifying Wash & Blow Dry",
    category: "treatments",
    categoryLabel: "Care & Treatments",
    salonPrice: 1500,
    genPrice: 2000,
    electricityPrice: 1500,
    homeAvailable: false,
    duration: "45 mins",
    description: "Dual-action scalp clarifying wash, deep nourishing rinse, and temperature-controlled blowout."
  },
  {
    id: "hair-coloring",
    name: "Hair Coloring (On Head)",
    category: "treatments",
    categoryLabel: "Care & Treatments",
    salonPrice: 10000,
    homeAvailable: false,
    badge: "Custom Color",
    duration: "2 hrs",
    description: "Professional single-process or accent hair coloring on natural hair with moisture-lock gloss treatment."
  },

  // 7. CHILDREN'S STYLING & BEAUTY ADD-ONS
  {
    id: "childrens-braids",
    name: "Children's Braids",
    category: "beauty",
    categoryLabel: "Kids & Beauty",
    salonPrice: 5000,
    homePrice: 10000,
    homeAvailable: true,
    duration: "2.5 - 3 hrs",
    description: "Patience-centered, low-tension protective braiding for young girls, accented with beads or colorful cords."
  },
  {
    id: "childrens-weaving",
    name: "Children's Weaving",
    category: "beauty",
    categoryLabel: "Kids & Beauty",
    salonPrice: 2500,
    homeAvailable: false,
    duration: "1.5 hrs",
    description: "Soft, gentle scalp cornrows designed specifically for delicate hair textures and sensitive young scalps."
  },
  {
    id: "strip-lash-installation",
    name: "Strip Lash Installation",
    category: "beauty",
    categoryLabel: "Kids & Beauty",
    salonPrice: 500,
    homeAvailable: false,
    duration: "15 mins",
    description: "Flawless strip lash placement with hypoallergenic, waterproof adhesive for a natural eye lift."
  },
  {
    id: "gel-polish",
    name: "Gel Polish Application",
    category: "beauty",
    categoryLabel: "Kids & Beauty",
    salonPrice: 3500,
    homeAvailable: false,
    badge: "Popular Add-on",
    duration: "45 mins",
    description: "Nail cuticle prep, shaping, and high-gloss LED-cured gel polish with up to 3 weeks of chip-resistant wear."
  },
  {
    id: "nail-polish",
    name: "Classic Nail Polish",
    category: "beauty",
    categoryLabel: "Kids & Beauty",
    salonPrice: 700,
    homeAvailable: false,
    duration: "25 mins",
    description: "Clean cuticle buffing, nail trimming, and dual-coat application of high-pigment nail lacquer."
  }
];



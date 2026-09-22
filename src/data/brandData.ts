import { ServiceItem, ReviewItem, GalleryItem, FaqItem, PriceListItem } from '../types';

export const BUSINESS_INFO = {
  name: "COMPREMIER'S TOUCH",
  legalName: "Compremier's Touch Beauty Studio",
  descriptor: "Bridal Hair · Braids · Wig Revamp · Beauty",
  businessType: "Beauty Salon / Hair Artistry Studio",
  tagline: "Your hair is treated as craft.",
  phone: "0708 303 9399",
  phoneFormatted: "+234 708 303 9399",
  phoneTel: "tel:+2347083039399",
  whatsappUrl: "https://wa.me/2347083039399?text=Hi%20Compremier's%20Touch%2C%20I'd%20like%20to%20book%20an%20appointment.",
  address: "6 Effiong Ukpong St, Uyo 520103, Akwa Ibom, Nigeria",
  city: "Uyo, Akwa Ibom",
  googleRating: "4.8",
  googleReviewsCount: 50,
  hours: "Monday – Saturday: 9:00 AM – 5:00 PM · Closed Sunday",
  todayStatus: "Open · Closes 5 PM",
  specialties: ["Bridal Styling", "Knotless Braids", "Wig Revamp & Melt", "Locs & Dreadlocks"]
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
    tagline: "Trials, secure placement, and on-day touch-ups.",
    description: "From intimate civil ceremonies to traditional Nigerian wedding ceremonies and white wedding receptions, each bridal look is sculpted to honor your facial symmetry, wedding gown neckline, and personal poise.",
    details: [
      "In-depth bridal consultation & style exploration",
      "Hair texture preparation, conditioning & scalp care",
      "Trial session availability prior to the wedding date",
      "Veil, crown, hair vine & tiara secure placement",
      "Bridal morning on-site touch-up assurance"
    ],
    duration: "3 – 4 Hours",
    pricingNote: "Enquire for a bridal quote",
    imageUrl: localShot('craft-bridal.jpg') ?? IMAGES.bridalPrimary,
    featured: true
  },
  {
    id: "braids-twists",
    category: "braids",
    name: "Braids & Twists",
    tagline: "Knotless, goddess, and passion twists with scalp-friendly parting.",
    description: "Braids should protect your hair and keep tension off your hairline and edges. Every line is parted with surgical precision, and styles finish with hydration and edge care so your edges stay settled and the style lasts.",
    details: [
      "Knotless Braids (Small, Smedium, Medium, Large)",
      "Goddess Braids with luxury curly human hair tendrils",
      "Passion Twists & Bohemian Senegalese Twists",
      "Clean scalp hydration & edge treatment finishing",
      "Lightweight weight distribution for maximum scalp comfort"
    ],
    duration: "4 – 6 Hours",
    pricingNote: "Enquire for pricing & length options",
    imageUrl: localShot('craft-braids.jpg') ?? IMAGES.braidsPrimary,
    featured: false
  },
  {
    id: "wig-revamp-install",
    category: "wigs",
    name: "Wig Revamp & Installation",
    tagline: "Wash, detox, knot-bleach, pluck, and re-style to a fresh-out-the-bundle finish.",
    description: "Breathe new life into your cherished luxury wigs. We wash, deep-detox, reconstruct, pluck, bleach knots, and style them to look fresh out of the bundle, completed with flawless glueless or adhesive installations.",
    details: [
      "Deep clarifies, protein conditioning & steaming baths",
      "Lace cleaning, knot bleaching & custom plucked hairline",
      "Texture revival (Bone straight press, silk press, or curl redefine)",
      "Glueless customization & secure elastic band fitting",
      "Lace melt down with natural scalp illusion"
    ],
    duration: "1 – 2 Days (Revamp) / 90 Mins (Install)",
    pricingNote: "Enquire for revamping tiers & install",
    imageUrl: localShot('craft-wigs.jpg') ?? IMAGES.wigSilkMelt,
    featured: false
  },
  {
    id: "locs-dreadlocks",
    category: "locs",
    name: "Locs & Dreadlocks",
    tagline: "Palm-roll retwists, interlocking, and clean starter grids.",
    description: "Whether starting your locs or maintaining mature ones, we practice gentle palm-rolling, interlocking, and creative styling that respects the structural integrity of your hair.",
    details: [
      "Starter locs initiation & grid sectioning",
      "Loc wash, residue detox & botanical oil nourishment",
      "Precision retwist (Palm roll & interlocking options)",
      "Editorial loc up-dos, barrels, ropes & bridal loc styling",
      "Tension-free root management"
    ],
    duration: "2 – 3.5 Hours",
    pricingNote: "Enquire for consultation & retwist quote",
    imageUrl: localShot('craft-locs.jpg') ?? IMAGES.locsPrimary,
    featured: false
  },
  {
    id: "hair-care-treatments",
    category: "care",
    name: "Hair Care & Scalp Therapy",
    tagline: "Deep hydration, scalp detox, and protein repair before any install.",
    description: "Great hair artistry starts with healthy natural hair underneath. We offer targeted restorative treatments that balance moisture, elasticity, and scalp circulation before any installation.",
    details: [
      "Micro-mist deep hydration steaming therapy",
      "Scalp detox & clarifying tea tree exfoliation",
      "Protein bond strengthening masks",
      "Split-end dusting and perimeter trimming",
      "Natural hair blowout with low-heat silk finishing"
    ],
    duration: "60 – 90 Mins",
    pricingNote: "Enquire for treatment plans",
    imageUrl: localShot('craft-care.jpg') ?? IMAGES.handsCraft,
    featured: false
  },
  {
    id: "bespoke-addons",
    category: "addons",
    name: "Add-Ons & Special Services",
    tagline: "Interstate deliveries, on-location styling, and 24-hour rush revamps.",
    description: "Specialized support accommodating client schedules, long-distance wig revamps shipped across Nigeria, and on-location service for high-profile events.",
    details: [
      "Interstate wig delivery service (e.g. Lagos, Abuja, Port Harcourt deliveries)",
      "On-location bridal party styling & travel arrangements",
      "Emergency rush revamp turnarounds (24-hour service)",
      "Bridal accessories styling & placement assistance"
    ],
    duration: "Flexible",
    pricingNote: "Custom quote upon request",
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
    question: "How far in advance should I book my bridal hair styling or routine session?",
    answer: "For bridal and wedding party bookings, we recommend reserving your date 4 to 8 weeks in advance to guarantee date exclusivity and schedule a comprehensive bridal hair trial. For routine studio services such as knotless braids, loc retwists, or lace wig installations, booking 3 to 7 days in advance ensures your preferred time slot."
  },
  {
    id: "faq-booking-2",
    category: "booking",
    categoryLabel: "Booking",
    question: "Is a deposit required to confirm my appointment?",
    answer: "Yes. A modest commitment deposit (30% for routine studio appointments and 50% for bridal packages) is required to secure your selected date and artist. Your remaining balance is settled conveniently upon completion of your styling session."
  },
  {
    id: "faq-booking-3",
    category: "booking",
    categoryLabel: "Booking",
    question: "Do you travel for destination weddings or on-location bridal glam?",
    answer: "Absolutely. Compremier's Touch regularly travels across Akwa Ibom State (Eket, Ikot Ekpene, Oron) and interstate to Port Harcourt, Calabar, Abuja, and Lagos for on-location bridal preparation and full-day wedding accompaniment. Travel and lodging arrangements are transparently quoted during your initial consultation."
  },
  {
    id: "faq-prep-1",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "How should I prepare my natural hair before arriving at the studio?",
    answer: "Please arrive with your hair freshly shampooed, thoroughly detangled, blown out straight (free of heavy oils or solid pomades), and 100% dry. If you would prefer in-studio washing, clarifying scalp detox, and blow-drying, simply add our wash service when booking."
  },
  {
    id: "faq-prep-2",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "What is the timeline and procedure for wig revamp and lace customization?",
    answer: "Wigs must be dropped off at our Uyo studio at least 3 to 5 working days before your desired installation or pickup date. This grants sufficient time for clarifying washes, deep conditioning steam treatments, lace knot bleaching, precise hairline plucking, and custom heat sculpting."
  },
  {
    id: "faq-prep-3",
    category: "preparation",
    categoryLabel: "Preparation",
    question: "Do you provide extension hair and attachments, or should I bring my own?",
    answer: "You are welcome to bring your preferred braiding extensions (such as X-Pression or Darling), or purchase our in-studio selection of pre-stretched premium braiding hair, human hair curls for bohemian styles, and HD lace caps for maximum convenience."
  },
  {
    id: "faq-policy-1",
    category: "policies",
    categoryLabel: "Policies",
    question: "What is your cancellation and rescheduling policy?",
    answer: "We understand unexpected schedule adjustments happen. Routine studio appointments may be rescheduled without forfeiture of deposit when notified at least 24 hours in advance. For bridal bookings, deposits are transferable to a new date with at least 14 days' written notice."
  },
  {
    id: "faq-policy-2",
    category: "policies",
    categoryLabel: "Policies",
    question: "What is your studio policy on punctuality and late arrivals?",
    answer: "To ensure every client enjoys an uninterrupted, tranquil styling experience, we offer a 15-minute grace period. Arriving more than 20 minutes late may require modifying your styling plan or rescheduling to avoid delaying subsequent appointments."
  },
  {
    id: "faq-policy-3",
    category: "policies",
    categoryLabel: "Policies",
    question: "Do you provide aftercare guidance and touch-up sessions?",
    answer: "Yes. Every client receives personalized maintenance recommendations, satin bonnet tips, and scalp hydration guidelines. Touch-up sessions for braids perimeter, loc root maintenance, and lace frontal re-gluing are gladly scheduled within 3 to 4 weeks."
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
    description: "Sharp, high-definition horizontal stitch lines engineered with surgical precision and neat edges."
  },
  {
    id: "all-back-classic",
    name: "Classic All-Back",
    category: "weaving",
    categoryLabel: "Ghana Weaving",
    salonPrice: 1500,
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
    salonPrice: 8000,
    homeAvailable: false,
    badge: "Client Favorite",
    duration: "3 - 4 days",
    description: "Clarifying deep wash, protein steam bath, knot bleaching review, hairline re-plucking, and signature heat styling."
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
    name: "Wig Silk Straightening",
    category: "wigs",
    categoryLabel: "Wigs & Styling",
    salonPrice: 2000,
    genPrice: 3500,
    electricityPrice: 2000,
    homeAvailable: false,
    duration: "45 mins",
    description: "Glass-hair silk press treatment providing bone-straight sleekness, frizz immunity, and healthy luster."
  },

  // 4. NATURAL HAIR & LOC ARTISTRY
  {
    id: "beginners-locs",
    name: "Beginners Locs (Starter Locs)",
    category: "natural",
    categoryLabel: "Natural & Locs",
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
    categoryLabel: "Natural & Locs",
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
    categoryLabel: "Natural & Locs",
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
    categoryLabel: "Natural & Locs",
    salonPrice: 3500,
    homeAvailable: false,
    duration: "1 hr",
    description: "Professional sleek molding and ponytail installation with custom swooped edge detailing."
  },
  {
    id: "crochet-installation",
    name: "Crochet Installation",
    category: "natural",
    categoryLabel: "Natural & Locs",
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



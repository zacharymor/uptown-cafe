import { foodGallery, paintings } from "@/lib/assets";

/**
 * Single source of truth for café content & business details.
 * Extend with ordering / pickup flags later without restructuring pages.
 */
export const site = {
  name: "UpTown Cafe & Bakery",
  /** Used in meta title with state, e.g. "[name] | Bedford, PA" */
  city: "Bedford",
  tagline: "Honest food. A welcome for everyone.",
  description:
    "Bedford, PA café and bakery—breakfast, lunch, and coffee made with care. Walk in hungry—we’ll take care of you.",

  phoneDisplay: "(814) 209-9449",
  phoneTel: "+18142099449",
  email: "hello@uptowncafe.example",
  address: {
    street: "6175 Lincoln Hwy",
    city: "Bedford",
    state: "PA",
    zip: "15522",
    /** Search query for embed iframe + directions API */
    mapsQuery: "UpTown Cafe & Bakery, 6175 Lincoln Hwy, Bedford, PA 15522",
    /** Canonical place page (no tracking params) — matches Google Business Profile */
    googleMapsPlaceUrl:
      "https://www.google.com/maps/place/UpTown+Cafe+%26+Bakery,+6175+Lincoln+Hwy,+Bedford,+PA+15522",
  },

  /** Feature flags for future modules */
  features: {
    onlineOrdering: false as boolean,
    pickupDelivery: false as boolean,
    loyaltySignup: false as boolean,
    reservations: true as boolean,
  },

  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Hours", href: "#visit" },
    { label: "Contact", href: "#reserve" },
  ],

  hours: [
    { label: "Monday", value: "7:00 AM – 3:00 PM" },
    { label: "Tuesday", value: "7:00 AM – 3:00 PM" },
    { label: "Wednesday", value: "Closed" },
    { label: "Thursday", value: "7:00 AM – 3:00 PM" },
    { label: "Friday", value: "7:00 AM – 3:00 PM" },
    { label: "Saturday", value: "7:00 AM – 3:00 PM" },
    { label: "Sunday", value: "Closed" },
  ],

  parkingNote: "Street parking out front; small lot behind the building.",

  social: {
    facebook: "https://www.facebook.com/p/UpTown-Cafe-Bakery-61575981375228/",
    instagram: "https://www.instagram.com/_uptowncafe2025/",
  },

  /** Short quotes from public Google reviews (edited lightly for length). */
  testimonials: [
    {
      quote:
        "Delicious food and coffee—the homemade syrups are a difference maker. Service was fast, friendly, and our food came out quick.",
      attribution: "Ashley B.",
      rating: 5,
    },
    {
      quote:
        "Always delicious. Decaf and matcha are my go-to’s; the baked goods are second to none. Highly recommend anything with their sourdough.",
      attribution: "Abi P.",
      rating: 5,
    },
    {
      quote:
        "One of the cleanest and nicest cafés I’ve ever been to. I wish they had one in Pittsburgh!",
      attribution: "Mitra S.",
      rating: 5,
    },
    {
      quote:
        "Top-notch service—you feel like a valued guest. Beautiful space, real plates and cups, and thoughtful latte art.",
      attribution: "Rebecca Z.",
      rating: 5,
    },
    {
      quote:
        "Food quality is stellar, even at the busiest time of morning. Paninis, burgers, breakfast—I’d recommend it to everyone.",
      attribution: "Darwin S.",
      rating: 5,
    },
    {
      quote:
        "Everything was first class: courteous, friendly, knowledgeable, fast service. Spotlessly clean—and we’ll return.",
      attribution: "Rick B.",
      rating: 5,
    },
  ],

  about: {
    heading: "Our table is open",
    body: `We opened UpTown because we believe good days start around a good meal. Everything is prepared in our kitchen with ingredients we’d serve our own family—no shortcuts, no fuss, just honest cooking and a calm place to land between the rush of life.`,
    images: [
      {
        src: paintings[0],
        alt: "Original artwork on display at UpTown Cafe & Bakery",
      },
      {
        src: paintings[1],
        alt: "Artwork in our dining room",
      },
    ],
  },

  /** Full menu graphic (single source of truth for offerings & prices) */
  menuBoard: {
    src: "/menu-highres.png",
    alt: "UpTown Cafe & Bakery menu: coffee, non-coffee drinks, pastries, breakfast, lunch, burgers, and soups with prices.",
  },

  gallery: foodGallery.map((src, i) => ({
    src,
    alt: `UpTown Cafe & Bakery food and dining photo ${i + 1}`,
  })),

  finalCta: {
    line: "Come hungry—we’ll save you a seat.",
  },
} as const;

export type SiteConfig = typeof site;

export function mapsEmbedUrl(query: string) {
  const q = encodeURIComponent(query);
  return `https://maps.google.com/maps?q=${q}&output=embed`;
}

export function directionsUrl(query: string) {
  const q = encodeURIComponent(query);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

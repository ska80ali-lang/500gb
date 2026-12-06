/**
 * PRODUCT CONFIGURATION — the single source of truth for product facts.
 *
 * Edit this file to change the price, name, copy, categories, software list
 * or FAQ. Components read from here; nothing below is duplicated elsewhere.
 *
 * Only include facts the owner has confirmed. Do not add asset counts per
 * category, file formats, plugin names or course details unless confirmed.
 */

import { site } from "./site";

export type CategoryId = "transitions" | "luts" | "sfx" | "vfx" | "plugins";

export type ImageSlot = {
  /**
   * Path inside /public, e.g. "/assets/transitions/preview.webp".
   * Leave as null until the real image is added: a labelled placeholder is shown instead.
   */
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /** What the real image should show. Displayed on the placeholder until `src` is set. */
  replaceWith: string;
};

export type AssetCategory = {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  examples: string[];
  /** Accent hue used for the category's subtle identity. */
  tint: string;
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    image: ImageSlot;
    note?: string;
  };
};

export const product = {
  name: "The 500GB Creator Editor Bundle",
  shortName: "Creator Editor Bundle",
  tagline: "The Ultimate Video Editing Assets Mega Bundle",
  description:
    "Transitions, LUTs, sound effects, VFX overlays and editing tools — a large collection of video-editing resources gathered into one creator-focused bundle.",

  /** Price in whole rupees. Change this one value to update every price on the site. */
  price: 299,
  currency: "INR",
  locale: "en-IN",

  /**
   * External SuperProfile checkout link. Set via the NEXT_PUBLIC_CHECKOUT_URL
   * environment variable (see .env.example and README). Leave empty until the
   * final link is available.
   */
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "",
  /** Open checkout in a new tab. Same tab is usually smoother for buyers. */
  checkoutOpensInNewTab: false,

  /** Label shown next to the price, taken from the supplied product page. */
  priceLabel: "Launch price",
  /**
   * Struck-through comparison price shown in the hero only (e.g. ₹1,999 → ₹299).
   * Matches the "Sub Total ₹1,999" shown on the SuperProfile checkout.
   * Use a genuine regular/earlier price. Set to null to hide it.
   */
  compareAtPrice: 1999 as number | null,

  stats: {
    size: { value: "500GB+", label: "Premium editing assets" },
    files: { value: "1,00,000+", label: "Ready-to-use files" },
    platforms: { value: "6", label: "Listed editing platforms" },
    bonus: { value: "24 hrs", label: "Video editing course bonus" },
  },

  bonus: {
    hours: 24,
    title: "Video Editing Courses",
    summary:
      "A 24-hour video editing course bonus is advertised with this bundle. Detailed course contents can be confirmed from the product delivery information.",
  },

  access: [
    {
      title: "Instant access",
      body: "Access is advertised as instant after you purchase through the external checkout.",
    },
    {
      title: "Lifetime access",
      body: "Lifetime access to the bundle is included, as advertised for this product.",
    },
    {
      title: "No hidden charges",
      body: "The bundle is advertised with no hidden charges.",
    },
  ],

  cta: {
    primary: "Get the Bundle",
    header: "Get the Bundle",
    secondary: "Explore what’s inside",
    final: "Unlock the Bundle",
    unavailableMessage: "Purchase link will be available soon.",
  },

  compatibilityDisclaimer:
    "Compatibility depends on the format of each individual asset and the software version. Not every asset is guaranteed to work in every application.",

  software: [
    { name: "Adobe Premiere Pro", monogram: "PR", kind: "Desktop editor" },
    { name: "Adobe After Effects", monogram: "AE", kind: "Motion & compositing" },
    { name: "DaVinci Resolve", monogram: "DR", kind: "Edit & color" },
    { name: "Final Cut Pro X", monogram: "FC", kind: "Desktop editor" },
    { name: "CapCut", monogram: "CC", kind: "Desktop & mobile editor" },
    { name: "VN Editor", monogram: "VN", kind: "Mobile editor" },
  ],

  categories: [
    {
      id: "transitions",
      name: "Cinematic Transitions",
      shortName: "Transitions",
      description: "Move between shots with energy, from subtle cuts to bold camera moves.",
      examples: ["Camera transitions", "Seamless zoom", "Smooth cuts", "Spin & glitch"],
      tint: "#C2620A",
      showcase: {
        eyebrow: "Cinematic Transitions",
        title: "Cuts that carry momentum.",
        body: "Camera, zoom, smooth, spin and glitch-style transitions for reels, YouTube videos and ads — so a change of shot can feel intentional.",
        points: ["Camera transitions", "Seamless zoom transitions", "Smooth cuts", "Zoom, spin & glitch effects"],
        image: {
          src: "/assets/showcase/transitions.webp",
          alt: "Cinematic transition previews: zoom, pan, glitch, spin, whip and flash.",
          width: 1600,
          height: 1000,
          replaceWith: "A still frame or contact sheet from the bundle’s transition packs (16:10).",
        },
      },
    },
    {
      id: "luts",
      name: "Professional LUTs & Color Presets",
      shortName: "LUTs & Color",
      description: "Ready-to-use color presets for cinematic, moody and vibrant looks.",
      examples: ["Cinematic grading", "Moody looks", "Vibrant looks", "Ready-to-use presets"],
      tint: "#0E7C72",
      showcase: {
        eyebrow: "LUTs & Color Presets",
        title: "A new look, in a few clicks.",
        body: "Color presets apply a prepared grade to your footage as a starting point. Pick a cinematic, moody or vibrant look, then fine-tune it to suit your shot.",
        points: ["Cinematic color grading", "Moody looks", "Vibrant looks", "Ready-to-use color presets"],
        image: {
          src: "/assets/showcase/lut-after.webp",
          alt: "Mountain landscape frame after color grading, with a warm sunset sky and rich greens.",
          width: 1600,
          height: 1000,
          replaceWith: "The same real frame after applying one of the bundle’s LUTs (16:10, must match the ‘before’ image).",
        },
        note: "Results vary with your footage, exposure and software.",
      },
    },
    {
      id: "sfx",
      name: "High-Quality Sound Effects",
      shortName: "Sound Effects",
      description: "Punctuate cuts and motion with sound designed for video editing.",
      examples: ["Whooshes", "Hits", "Risers", "Impacts"],
      tint: "#4F46E5",
      showcase: {
        eyebrow: "Sound Effects",
        title: "Hear the edit land.",
        body: "Whooshes, hits, risers and impacts help transitions, titles and storytelling beats feel complete. Drop them on your timeline where the moment needs weight.",
        points: ["Whooshes", "Hits", "Risers", "Impacts"],
        image: {
          src: "/assets/showcase/sound-effects.webp",
          alt: "Editing timeline with sound-effect waveforms and categories such as whoosh, impact, rise and ambience.",
          width: 1600,
          height: 1000,
          replaceWith: "A screenshot of your own timeline using the bundle’s sound effects (16:10).",
        },
      },
    },
    {
      id: "vfx",
      name: "VFX Assets & Overlays",
      shortName: "VFX & Overlays",
      description: "Layer fire, smoke, light and particles over your footage for added depth.",
      examples: ["Fire", "Smoke", "Light leaks", "Particles", "Cinematic overlays"],
      tint: "#D93A1F",
      showcase: {
        eyebrow: "VFX & Overlays",
        title: "Atmosphere, layered on.",
        body: "Fire, smoke, light leaks, particles and cinematic overlays sit on top of your footage to add texture, warmth and depth to suitable shots.",
        points: ["Fire", "Smoke", "Light leaks", "Particles", "Cinematic overlays"],
        image: {
          src: "/assets/showcase/vfx-overlays.webp",
          alt: "Fire, smoke and particle overlays on a cinematic shot, with light-leak, energy and rain effect previews.",
          width: 1600,
          height: 1000,
          replaceWith: "A still of fire, smoke or light-leak overlays from the bundle (16:10).",
        },
      },
    },
    {
      id: "plugins",
      name: "Plugins & Advanced Tools",
      shortName: "Plugins & Tools",
      description: "Additional creative resources and tools for your editing workflow.",
      examples: ["Creative resources", "Workflow tools", "Advanced tools"],
      tint: "#4D7C0F",
      showcase: {
        eyebrow: "Plugins & Advanced Tools",
        title: "Extra tools for the workflow.",
        body: "Beyond the core asset packs, the bundle includes plugins, advanced tools and additional creative resources for editing workflows. Requirements vary by tool and software.",
        points: ["Editing workflow resources", "Creative tools", "Advanced tools, where included"],
        image: {
          src: "/assets/showcase/plugins-tools.webp",
          alt: "Plugins and tools preview: color grading wheels, a plugins panel and a timeline with effects applied.",
          width: 1600,
          height: 1000,
          replaceWith: "A screenshot of a plugin or tool that is actually included in the bundle (16:10).",
        },
        note: "Specific tools and their requirements are listed in the delivered files.",
      },
    },
  ] satisfies AssetCategory[],

  /** The ‘before’ half of the LUT comparison. Must match the ‘after’ image in size. */
  lutBeforeImage: {
    src: "/assets/showcase/lut-before.webp",
    alt: "The same mountain landscape frame before color grading, flat and grey.",
    width: 1600,
    height: 1000,
    replaceWith: "A real ungraded (flat/log) frame — the same frame used for the ‘after’ image (16:10).",
  } satisfies ImageSlot,


  /** Hero product mockup (transparent background). Set `src` to null to show the code-drawn box instead. */
  heroImage: {
    src: "/assets/hero/bundle-box.webp",
    alt: "The 500GB+ Creator Editor Bundle product box, showing transitions, LUTs and presets, sound effects, VFX and overlays, and plugins and tools.",
    width: 925,
    height: 1386,
    replaceWith: "Transparent PNG of the bundle box or cover (about 1200×1500).",
  } satisfies ImageSlot,

  /** "Stop searching" comparison. Keep claims modest and supported. */
  comparison: {
    without: [
      "Hunting across many sites for each asset",
      "Reusing the same few effects in every edit",
      "Rebuilding effects by hand, project after project",
      "Files scattered across random downloads",
      "Plain edits with little variety",
    ],
    with: [
      "Five asset categories in one collection",
      "More transitions, looks, sounds and overlays to try",
      "Ready-to-use resources that can cut repetitive work",
      "Everything kept together in one bundle",
      "Assets that help add polish and variety",
    ],
  },


  audience: [
    {
      title: "Freelance video editors",
      body: "For editors working on client projects who want a broader set of creative resources.",
    },
    {
      title: "Instagram Reel editors",
      body: "For short-form editors working with fast-paced social content.",
    },
    {
      title: "YouTube editors",
      body: "For creators and editors producing long-form or short-form videos.",
    },
    {
      title: "Content creators & influencers",
      body: "For creators who edit their own content and want more creative options.",
    },
    {
      title: "Beginners",
      body: "For people learning video editing who want to explore different asset categories.",
    },
    {
      title: "Freelancers & creative agencies",
      body: "For teams or individuals working across many different kinds of video projects.",
    },
  ],
} as const;

export type Product = typeof product;

/** FAQ content. Answers are plain text; keep them accurate to confirmed facts. */
export const faqs: { question: string; answer: string[] }[] = [
  {
    question: `Is this really worth ${formatPrice()}?`,
    answer: [
      `For a one-time ${formatPrice()}${product.compareAtPrice ? ` (regular price ${formatPrice(product.compareAtPrice)})` : ""}, you get 500GB+ of editing assets: 1,00,000+ ready-to-use files across transitions, LUTs, sound effects, VFX overlays and plugins, plus a 24-hour video editing course bonus.`,
      "No subscription and no hidden charges. You pay once and get lifetime access.",
    ],
  },
  {
    question: "How will I receive the files after purchase?",
    answer: [
      "You get instant access through download links right after payment. There is no waiting: you can start downloading immediately.",
    ],
  },
  {
    question: "Is this beginner-friendly?",
    answer: [
      "Yes. The assets are ready to use, and many are simple drag-and-drop, so even beginners can start using the transitions, LUTs and sound effects easily.",
      "A few advanced assets may need basic knowledge of your editing software, such as importing files or applying a LUT.",
    ],
  },
  {
    question: "Which software does this work with?",
    answer: [
      "The bundle includes resources for all the popular editing apps, including Premiere Pro, After Effects, DaVinci Resolve, Final Cut Pro X, CapCut and VN Editor, and more.",
      "Each asset’s compatibility depends on its file format and your software version.",
    ],
  },
  {
    question: "Do I need a powerful PC or laptop?",
    answer: [
      "Not necessarily. Most assets work on normal systems. Because this is a 500GB+ bundle, make sure you have enough storage space for the files you download.",
    ],
  },
  {
    question: "What is included in the bundle?",
    answer: [
      "Five categories: Cinematic Transitions, Professional LUTs & Color Presets, High-Quality Sound Effects, VFX Assets & Overlays, and Plugins & Advanced Tools — 500GB+ in total, with 1,00,000+ ready-to-use files.",
    ],
  },
  {
    question: "Is a course included?",
    answer: [
      "Yes, a 24-hour video editing course bonus is advertised with the bundle. Detailed course contents are shared with your purchase.",
    ],
  },
  {
    question: "Will every asset work in every editing software?",
    answer: [
      "No. Different assets come in different file formats, and whether a file works depends on that format, your software and its version. No universal compatibility guarantee is made.",
    ],
  },
  {
    question: "Is lifetime access included?",
    answer: ["Yes. You pay once and keep access to the bundle for life."],
  },
  {
    question: "What if I face any issue with the download or files?",
    answer: [
      `Contact support anytime at ${site.contact.email} with your order details and a short description (a screenshot helps). We’ll help you resolve any issue with access, downloads or usage.`,
    ],
  },
  {
    question: "Can I get a refund?",
    answer: [
      "Because this is a digital product delivered instantly, purchases are non-refundable. If your files are corrupted, won’t download, or you didn’t receive access — and we can’t fix it — you’re eligible for a refund. See the Refund Policy for details.",
    ],
  },
];

/** Format a rupee amount using Indian number formatting, e.g. ₹39 or ₹1,499. */
export function formatPrice(amount: number = product.price): string {
  return new Intl.NumberFormat(product.locale, {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

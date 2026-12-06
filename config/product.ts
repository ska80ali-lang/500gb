/**
 * PRODUCT CONFIGURATION — the single source of truth for product facts.
 *
 * Edit this file to change the price, name, copy, categories, software list
 * or FAQ. Components read from here; nothing below is duplicated elsewhere.
 *
 * Only include facts the owner has confirmed. Do not add asset counts per
 * category, file formats, plugin names or course details unless confirmed.
 */

export type CategoryId = "transitions" | "luts" | "sfx" | "vfx" | "plugins";

export type ImageSlot = {
  /** Path inside /public. Replace the file at this path to change the image. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** What a real replacement image should show (shown in development only). */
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
  price: 39,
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
      "An advertised 24-hour video editing course bonus is included with the bundle. Detailed course contents can be confirmed from the product delivery information.",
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
          src: "/assets/transitions/cinematic-transitions.webp",
          alt: "Illustration of a cinematic zoom transition: frames rushing toward a bright centre point.",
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
          src: "/assets/luts/color-grading-after.webp",
          alt: "Illustrative landscape with a cinematic teal-and-amber color grade applied.",
          width: 1600,
          height: 1000,
          replaceWith: "The same real frame after applying one of the bundle’s LUTs (16:10, must match the ‘before’ image).",
        },
        note: "Illustrative preview. Results vary with your footage, exposure and software.",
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
          src: "/assets/sound-effects/audio-timeline.webp",
          alt: "Illustration of an editing timeline with sound-effect clips and waveforms on several audio tracks.",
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
          src: "/assets/vfx/fire-smoke-overlays.webp",
          alt: "Illustration of VFX overlays: warm fire glow, drifting smoke, a light leak and floating particles on black.",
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
          src: "/assets/plugins/creative-tools.webp",
          alt: "Illustration of a generic editing tool panel with sliders, presets and a preview area.",
          width: 1600,
          height: 1000,
          replaceWith: "A screenshot of a plugin or tool that is actually included in the bundle (16:10).",
        },
        note: "Illustrative preview. Specific tools and their requirements are listed in the delivered files.",
      },
    },
  ] satisfies AssetCategory[],

  /** The ‘before’ half of the LUT comparison. Must match the ‘after’ image in size. */
  lutBeforeImage: {
    src: "/assets/luts/color-grading-before.webp",
    alt: "The same illustrative landscape before color grading, with flat, desaturated colors.",
    width: 1600,
    height: 1000,
    replaceWith: "A real ungraded (flat/log) frame — the same frame used for the ‘after’ image (16:10).",
  } satisfies ImageSlot,

  bonusImage: {
    src: "/assets/general/course-bonus.webp",
    alt: "Graphic of stacked lesson cards around a 24-hour clock ring, representing the course bonus.",
    width: 1200,
    height: 1200,
    replaceWith: "A static graphic for the 24-hour course bonus — not a video thumbnail (1:1).",
  } satisfies ImageSlot,

  benefits: [
    {
      title: "Spend less time searching",
      body: "Different editing resources in one collection can reduce the need to hunt across many sources.",
    },
    {
      title: "Explore more creative styles",
      body: "Transitions, color looks, sound effects and overlays give you more options to experiment with.",
    },
    {
      title: "Build a faster workflow",
      body: "Ready-to-use resources may help reduce repetitive manual work, depending on the project and software.",
    },
    {
      title: "Add polish to your edits",
      body: "The included asset types can help you add finish and variety to suitable videos.",
    },
    {
      title: "Keep resources together",
      body: "Multiple categories of assets, brought together in a single product.",
    },
  ],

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
    question: "What is The 500GB Creator Editor Bundle?",
    answer: [
      "It is a digital collection of video-editing resources — cinematic transitions, LUTs and color presets, sound effects, VFX assets and overlays, plus additional plugins and tools — brought together in one bundle.",
    ],
  },
  {
    question: "What is included in the bundle?",
    answer: [
      "The bundle is organised around five categories: Cinematic Transitions, Professional LUTs & Color Presets, High-Quality Sound Effects, VFX Assets & Overlays, and Plugins & Advanced Tools. A 24-hour video editing course bonus is also advertised.",
    ],
  },
  {
    question: "Which editing software does it support?",
    answer: [
      "The bundle includes resources for multiple editing workflows, including Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, Final Cut Pro X, CapCut and VN Editor.",
      "Compatibility depends on the format of each individual asset and the software version.",
    ],
  },
  {
    question: "Will every asset work in every editing software?",
    answer: [
      "No. No universal compatibility guarantee is made. Different assets come in different file formats, and whether a file works depends on that format, your software and its version.",
    ],
  },
  {
    question: "Is this suitable for beginners?",
    answer: [
      "Yes, beginners can explore the resources. Some assets may require basic knowledge of your editing software — for example, knowing how to import files, apply a LUT or place an overlay on your timeline.",
    ],
  },
  {
    question: "How much content is included?",
    answer: ["The bundle is advertised as 500GB+ of assets with 1,00,000+ ready-to-use files."],
  },
  {
    question: "Is a course included?",
    answer: [
      "Yes, a 24-hour video editing course bonus is advertised with the bundle. Detailed course contents can be confirmed from the product delivery information.",
    ],
  },
  {
    question: "How will I receive access?",
    answer: [
      "Purchases are completed on an external checkout page. Access is advertised as instant after purchase, and the access details are provided with your purchase.",
    ],
  },
  {
    question: "Is lifetime access included?",
    answer: ["Yes. Lifetime access to the bundle is advertised, based on the product information."],
  },
  {
    question: "What should I do if I face a download or file issue?",
    answer: [
      "Please use the support or contact details provided with your purchase, and include a short description of the issue so it can be looked into.",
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

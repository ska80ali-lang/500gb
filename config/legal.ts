/**
 * LEGAL PAGES CONTENT — Privacy Policy, Terms & Conditions, Refund Policy.
 *
 * Plain-language policies for a digital product sold through an external
 * checkout (SuperProfile). Edit the text here; the pages render it as-is.
 * This is a general template, not legal advice — have it reviewed if needed.
 */
import { product } from "./product";
import { site } from "./site";

export type LegalBlock = { heading: string; paragraphs?: string[]; list?: string[] };
export type LegalDoc = { title: string; description: string; updated: string; intro: string; sections: LegalBlock[] };

/** Days after purchase within which a file/access problem must be reported for a refund. */
export const REFUND_REPORT_WINDOW_DAYS = 7;

const LAST_UPDATED = "6 December 2026";
const email = site.contact.email;
const name = product.name;

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  description: `How ${name} handles your information.`,
  updated: LAST_UPDATED,
  intro: `This Privacy Policy explains what information is handled when you visit this website, buy ${name} through our external checkout, or contact us for support.`,
  sections: [
    {
      heading: "Information this website collects",
      paragraphs: [
        "This website is an information page only. It has no sign-up, login or contact forms, and it does not ask you for personal details.",
        "Like most websites, our hosting provider may automatically record basic technical data (such as IP address, browser type and pages visited) in server logs for security and performance. We do not use this data to identify you.",
        "This website uses the Meta Pixel, an advertising tool from Meta (Facebook and Instagram). It uses cookies and similar technology to record that a browser visited this page and viewed the pricing section, so we can measure our ads and show them to people who may be interested. It does not collect your name, email or payment details on this website.",
        "You can control ad personalisation in your Facebook or Instagram ad settings, and block or delete cookies in your browser settings.",
      ],
    },
    {
      heading: "Purchases and payments",
      paragraphs: [
        "Purchases are completed on an external checkout page provided by SuperProfile. The details you enter there (such as name, email address, phone number and payment information) are collected and processed by SuperProfile and its payment partners under their own privacy policies.",
        "We never see or store your card, UPI or banking details. We may receive basic order information (such as your name, email address, phone number and order details) so that we can send your download link by email and WhatsApp and provide support.",
      ],
    },
    {
      heading: "Support emails",
      paragraphs: [
        `If you email us at ${email}, we use your email address and the details you share only to reply and resolve your request. We keep this correspondence only as long as needed for support and record-keeping.`,
      ],
    },
    {
      heading: "How we use information",
      list: [
        "To send your download link by email and WhatsApp and provide access to the product you purchased.",
        "To respond to support and refund requests.",
        "To keep this website secure and working properly.",
        "To measure and improve our ads on Facebook and Instagram.",
      ],
      paragraphs: ["We do not sell, rent or trade your personal information."],
    },
    {
      heading: "Third-party links",
      paragraphs: [
        "This website links to external services, including the checkout page. Their privacy practices are governed by their own policies, which we encourage you to read.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        `You can ask us to access, correct or delete the personal information we hold about you by emailing ${email}. Requests about checkout or payment data may also need to be made to SuperProfile directly.`,
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: ["We may update this policy from time to time. The latest version will always be available on this page, with the date it was last updated."],
    },
    {
      heading: "Contact",
      paragraphs: [`For any privacy question, email ${email}.`],
    },
  ],
};

export const termsAndConditions: LegalDoc = {
  title: "Terms & Conditions",
  description: `Terms for buying and using ${name}.`,
  updated: LAST_UPDATED,
  intro: `By purchasing or using ${name} (“the bundle”), you agree to these Terms & Conditions. Please read them before buying.`,
  sections: [
    {
      heading: "The product",
      paragraphs: [
        `${name} is a digital product: a collection of video-editing resources such as transitions, LUTs and color presets, sound effects, VFX assets and overlays, and plugins and tools. No physical item is shipped.`,
        "Product descriptions, sizes and file counts are given as advertised on this website. We aim to keep them accurate, but minor differences may occur as the collection is organised or updated.",
      ],
    },
    {
      heading: "Purchase and payment",
      paragraphs: [
        "Purchases are made through an external checkout page provided by SuperProfile. Prices are shown in Indian Rupees (INR). Payment processing is handled by SuperProfile and its payment partners, and their terms also apply to your transaction.",
        "We may change the price of the bundle at any time. Any change does not affect orders that have already been completed.",
      ],
    },
    {
      heading: "Access and delivery",
      paragraphs: [
        "Access is instant after a successful purchase: you get the download link right away, and it is also sent to the email address and WhatsApp number used at checkout. Access is advertised as lifetime. Please keep your purchase details and download link safe.",
        `If you do not receive access, contact ${email} with your order details.`,
      ],
    },
    {
      heading: "Permitted use",
      list: [
        "You may use the assets in your own video projects, including projects you create for clients, subject to any licence terms included with individual assets.",
        "Some assets may come with their own licence or usage terms from their original creators. Where such terms are included, they apply to those assets and you are responsible for following them.",
        "Your access is for you (or your own team). Do not share your access link or files with others.",
      ],
    },
    {
      heading: "Not permitted",
      list: [
        "Reselling, redistributing, sharing, uploading or giving away the bundle or its files, in whole or in part, as they are or as a competing asset pack.",
        "Claiming the assets as your own original asset products.",
        "Using the assets for any unlawful purpose.",
      ],
    },
    {
      heading: "Software compatibility",
      paragraphs: [
        `${product.compatibilityDisclaimer} Some assets may require basic knowledge of your editing software. Software names on this website are trademarks of their respective owners; no affiliation or endorsement is implied.`,
      ],
    },
    {
      heading: "No guaranteed results",
      paragraphs: [
        "The bundle is a set of creative resources. We do not guarantee any specific outcome, such as views, followers, income, clients or a particular level of editing quality.",
      ],
    },
    {
      heading: "Optional add-ons",
      paragraphs: [
        "Any optional add-on offered at checkout (such as a video editing course) is not part of the bundle and is sold separately. It is provided only if you choose and pay for it, as described on the checkout page at the time of purchase.",
      ],
    },
    {
      heading: "Refunds",
      paragraphs: ["Refunds are handled under our Refund Policy, which forms part of these Terms."],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "The bundle is provided “as is”. To the fullest extent allowed by law, our total liability for any claim related to the product is limited to the amount you paid for it. We are not liable for indirect or consequential losses, such as loss of data, projects or income.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: ["These Terms are governed by the laws of India."],
    },
    {
      heading: "Changes and contact",
      paragraphs: [
        "We may update these Terms from time to time; the latest version is always on this page.",
        `Questions? Email ${email}.`,
      ],
    },
  ],
};

export const refundPolicy: LegalDoc = {
  title: "Refund Policy",
  description: `Refund rules for ${name}, a digital product.`,
  updated: LAST_UPDATED,
  intro: `${name} is a digital product that is delivered instantly and cannot be returned once accessed. For this reason, all sales are final and non-refundable, except in the specific cases below.`,
  sections: [
    {
      heading: "When you are eligible for help or a refund",
      list: [
        "The files are corrupted, damaged or will not download, and we are unable to fix the problem.",
        "You did not receive access to the product after a successful payment, and we are unable to provide it.",
        "You were charged more than once for the same order.",
      ],
      paragraphs: [
        "In these cases we will first try to fix the problem — for example, by sending a working download link or replacement files. If we cannot resolve it, we will issue a refund.",
      ],
    },
    {
      heading: "Not eligible for a refund",
      list: [
        "Change of mind after purchase or after accessing the files.",
        "Buying by mistake, or not reading the product description before purchase.",
        "An asset not working in a particular software, version or device — compatibility depends on each asset’s format and is not guaranteed (as stated on the product page).",
        "Not having the skills, software or hardware needed to use certain assets.",
        "Not liking a particular style, look or effect.",
      ],
    },
    {
      heading: "How to request help or a refund",
      list: [
        `Email ${email} within ${REFUND_REPORT_WINDOW_DAYS} days of your purchase.`,
        "Include the email address or phone number used at checkout and your order or payment details.",
        "Describe the problem and attach a screenshot or screen recording where possible (for example, the download error).",
      ],
      paragraphs: ["We will review your request and reply by email."],
    },
    {
      heading: "How approved refunds are paid",
      paragraphs: [
        "Approved refunds are made to the original payment method through the payment platform. The time for the amount to reach your account depends on your bank or payment provider.",
        "Once a refund is issued, access to the product may be removed.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`For any refund or download issue, email ${email}.`],
    },
  ],
};

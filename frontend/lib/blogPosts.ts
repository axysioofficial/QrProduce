export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-create-a-qr-code-for-a-website",
    title: "How to Create a QR Code for Your Website in 3 Steps",
    seoTitle: "How to Create a QR Code for a Website (Free)",
    excerpt:
      "Turn any link into a scannable QR code in under a minute: paste the URL, adjust the colors and size, then download it as PNG, SVG or JPEG.",
    category: "Guides",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 min read",
    sections: [
      {
        heading: "Before you start",
        paragraphs: [
          "A QR code is just a picture that stores a piece of text, in this case a web address. When someone points a phone camera at it, the phone reads the address and offers to open it. That means the quality of the code depends on two things: the link you put in and how readable the image is.",
          "Decide where the code will live first. A code on a phone screen can be small. A code on a poster read from across the room has to be much larger. That choice drives the size and file format you pick in step 3.",
        ],
      },
      {
        heading: "Step 1: Paste your link",
        paragraphs: [
          "Open the generator and paste the full address of the page you want people to reach, starting with https://. QrProduce accepts HTTP and HTTPS links up to 2,048 characters and tells you right away if the link is not valid.",
        ],
        bullets: [
          "Use the final address of the page, not a link that redirects several times.",
          "Shorter links create simpler, easier to scan patterns.",
          "Open the link yourself first to make sure it works on a phone.",
        ],
      },
      {
        heading: "Step 2: Adjust the design",
        paragraphs: [
          "The default black code on a white background is the most reliable choice. If you change the colors, keep the foreground clearly darker than the background. The generator warns you when the contrast is too low.",
          "You can also choose a module style (square, rounded or dots) and the error correction level. Square modules with Medium or High correction are the safest for print.",
        ],
      },
      {
        heading: "Step 3: Download and test",
        paragraphs: [
          "Pick the format that fits where the code will be used, then download it.",
        ],
        bullets: [
          "PNG: best for websites, social media and documents.",
          "SVG: best for print and design software, because it stays sharp at any size.",
          "JPEG: a smaller file when you do not need transparency.",
        ],
      },
      {
        heading: "Always scan before you publish",
        paragraphs: [
          "Scan the final file with at least two different phones, and scan the printed version if you are printing. A code that works on your monitor can fail on glossy paper or at a small size. A thirty second test saves a reprint.",
        ],
      },
    ],
  },
  {
    slug: "static-vs-dynamic-qr-codes",
    title: "Static vs Dynamic QR Codes: What Is the Difference?",
    seoTitle: "Static vs Dynamic QR Codes Explained",
    excerpt:
      "Static codes store the link inside the image. Dynamic codes point to a redirect you can change later. Here is how to choose between them.",
    category: "Basics",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 min read",
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "A static QR code contains the destination itself. A dynamic QR code contains a short address that belongs to a service, and that service forwards visitors to the real destination, which can be changed at any time.",
        ],
      },
      {
        heading: "How static QR codes work",
        paragraphs: [
          "With a static code, the final link is written into the pattern. Nothing sits between the phone and your page. Once generated, the code can never be edited, but it also cannot be switched off by a third party and has no expiry date.",
        ],
        bullets: [
          "Works as long as the destination page is online.",
          "No subscription or account needed to keep it alive.",
          "No scan tracking, because the scan never passes through a server.",
          "The destination cannot be changed after printing.",
        ],
      },
      {
        heading: "How dynamic QR codes work",
        paragraphs: [
          "A dynamic code points at a redirect address. You can edit where that address leads, and the service can count scans. The cost is that the code depends on the provider. If the provider shuts down or an account lapses, the printed code can stop working.",
        ],
        bullets: [
          "The destination can be updated without reprinting.",
          "Scan statistics are possible.",
          "The code depends on a third party staying available.",
          "Often tied to a paid plan.",
        ],
      },
      {
        heading: "Which one should you use?",
        paragraphs: [
          "Use a static code when the destination is permanent: a website home page, a menu page you control, a profile link. Think about using a dynamic code only if you truly need to change the destination later or measure scans.",
          "A practical middle ground is a static code that points to a page on your own domain. You can later change what that page shows, or redirect it, without touching the printed code. QrProduce creates static codes only, so this approach gives you flexibility while keeping control.",
        ],
      },
    ],
  },
  {
    slug: "qr-code-printing-guide",
    title: "QR Code Printing Guide: Size, Contrast and Error Correction",
    seoTitle: "QR Code Printing Guide: Size and Contrast",
    excerpt:
      "A QR code that looks fine on screen can fail on paper. Use these practical rules for size, color contrast, margin and error correction before you print.",
    category: "Guides",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "5 min read",
    sections: [
      {
        heading: "Choose the right file",
        paragraphs: [
          "For anything printed, download the SVG. It is a vector file, so it stays perfectly sharp whether it ends up on a business card or a banner. If you must use a raster file, export the largest size (1024 px) and avoid scaling it up further.",
        ],
      },
      {
        heading: "Make it big enough",
        paragraphs: [
          "A common rule of thumb is to print the code at least 2 cm by 2 cm (about 0.8 inches) for close range scanning, and larger as the scanning distance grows. A simple guide is that the code should be about one tenth of the distance it is scanned from. Longer links create denser patterns and need more space.",
        ],
        bullets: [
          "Business cards and packaging: at least 2 cm.",
          "Flyers and menus: 3 to 4 cm.",
          "Posters and signs: size it by viewing distance, then test.",
        ],
      },
      {
        heading: "Keep strong contrast",
        paragraphs: [
          "Scanners look for dark modules on a light background. Black on white is the safest. Dark blue or dark green on white also works. Avoid light foregrounds, low contrast pairs and inverted codes (light on dark), because many scanners cannot read them reliably.",
        ],
      },
      {
        heading: "Respect the quiet zone",
        paragraphs: [
          "The empty border around a code is called the quiet zone. The QR standard recommends four modules of space. QrProduce lets you set this margin from 0 to 10 modules. The default of 2 works with most modern phones, and 4 is a safer choice for print. Do not let text, borders or images touch the code.",
        ],
      },
      {
        heading: "Pick an error correction level",
        paragraphs: [
          "Error correction adds redundancy so a code can still be read if it is scuffed or partly covered. Low recovers about 7%, Medium about 15%, Quartile about 25% and High about 30%. Higher levels make the pattern denser, so they need a larger print size.",
        ],
        bullets: [
          "Screens and clean paper: Medium is usually enough.",
          "Outdoor, packaging or handled items: High.",
        ],
      },
      {
        heading: "Test the printed result",
        paragraphs: [
          "Print one copy first and scan it with an iPhone and an Android phone, in normal room lighting, from the distance real users will stand. Check glossy and curved surfaces in particular, because reflections can break scanning.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

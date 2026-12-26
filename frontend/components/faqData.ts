export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is a QR Code?",
    answer:
      "A QR (Quick Response) code is a two-dimensional barcode that stores information such as a website URL. Smartphone cameras and QR scanners can read it instantly to open the encoded link without typing.",
  },
  {
    question: "How can I generate a QR Code?",
    answer:
      "Simply paste a valid HTTP or HTTPS website URL into the input field, customize your colors, size, style, and error correction level if desired, click Generate QR Code, and download your file in PNG, SVG, or JPEG.",
  },
  {
    question: "Is QrProduce free?",
    answer:
      "Yes. QrProduce is completely free to use for creating and downloading static URL QR codes, with no sign-up, subscription, or hidden usage fees.",
  },
  {
    question: "Can I customize my QR Code?",
    answer:
      "Yes. You can customize foreground and background colors (with live contrast checking), output resolution (256, 512, or 1024 px), module style (square, rounded, or dots), quiet zone margin, and error correction level (Low, Medium, Quartile, or High).",
  },
  {
    question: "Can I download QR Codes?",
    answer:
      "Yes. Every generated QR code can be downloaded directly in PNG for web and sharing, scalable SVG for crisp printing and design tools, or JPEG for compact file sizes.",
  },
  {
    question: "Does QrProduce store my URLs?",
    answer:
      "No. QrProduce generates QR codes dynamically on demand without a database. Your submitted URLs and generated QR images are returned directly to your browser and are not stored on our servers.",
  },
  {
    question: "Do generated QR Codes expire?",
    answer:
      "No. QR codes generated with QrProduce are static QR codes that encode your destination URL directly. They do not expire and will continue to work as long as the linked website remains accessible.",
  },
];

// Additional questions shown only on the /faq page.
export const FAQ_PAGE_EXTRA_ITEMS: FaqItem[] = [
  {
    question: "What kind of links can I turn into a QR code?",
    answer:
      "Any valid HTTP or HTTPS link up to 2,048 characters. QrProduce encodes website URLs only, so other content types such as plain text, Wi-Fi details or contact cards are not supported.",
  },
  {
    question: "Which file format should I download?",
    answer:
      "Use PNG for websites, social media and documents. Use SVG when printing or editing in design software because it scales to any size without losing sharpness. Use JPEG when you need a smaller file and do not need transparency.",
  },
  {
    question: "What size should I choose?",
    answer:
      "QrProduce exports 256, 512 or 1024 pixel squares. 512 px suits most screens and small prints. Choose 1024 px or SVG for posters, banners and anything printed large.",
  },
  {
    question: "What does error correction do?",
    answer:
      "Error correction lets a scanner read a code even if part of it is dirty or damaged. Low recovers about 7% of the code, Medium about 15%, Quartile about 25% and High about 30%. Higher levels make the pattern denser, so keep it larger when you use High.",
  },
  {
    question: "Why won't my QR code scan?",
    answer:
      "The most common causes are low contrast between the foreground and background colors, a missing empty margin around the code, a code printed too small, or a very long link that makes the pattern dense. Use a dark foreground on a light background, keep the margin, increase the size and test on several phones.",
  },
  {
    question: "Can I add a logo to my QR code?",
    answer:
      "Not at the moment. QrProduce focuses on clean, reliable codes with custom colors, styles and sizes.",
  },
  {
    question: "Is it a static or a dynamic QR code?",
    answer:
      "Static. The link is encoded directly in the image, so the code never expires and does not rely on our servers. It also means the destination cannot be changed after the code is printed.",
  },
  {
    question: "Can I use the QR codes commercially?",
    answer:
      "Yes. You can download, print, share and use the generated QR code images in personal or commercial projects, as described in our Terms & Conditions.",
  },
  {
    question: "Is there a limit on how many QR codes I can create?",
    answer:
      "There is no account or daily quota, but the service applies standard rate limiting to keep it fast and fair for everyone. If you reach it, wait a moment and try again.",
  },
];

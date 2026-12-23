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

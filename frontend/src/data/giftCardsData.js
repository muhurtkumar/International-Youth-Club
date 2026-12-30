import mountainsImg from "../assets/what-we-offer/mountains.avif";
import trailsImg from "../assets/what-we-offer/trails.avif";
import life1Img from "../assets/Careers/life-1.jpeg";
import life2Img from "../assets/Careers/life-2.jpg";

export const giftCardStats = [
  { value: "₹1K–₹1L", label: "Flexible denominations" },
  { value: "Instant", label: "Email delivery" },
  { value: "4.9★", label: "Guest happiness score" },
  { value: "100%", label: "After-sales support" },
];

export const capsulePhotos = [
  { src: mountainsImg, alt: "Friends overlooking vast green Himalayan mountain ridges" },
  { src: trailsImg, alt: "Looking straight up through tall evergreen pine canopy" },
  { src: life1Img, alt: "Lush alpine meadow surrounded by pine forests and snow peaks" },
  { src: life2Img, alt: "Smiling young travelers taking a group selfie outdoors" },
];

export const giftCards = [
  {
    id: "band-baaja-baaraat",
    title: "Just Married, Now Let's Travel",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#f4b41a",
    innerBg: "#a62426",
    patternColor: "#b83b14",
    patternType: "diamond",
    headlineLines: ["BAND BAAJA", "BAARAAT"],
    headlineColor: "#f7c43c",
    headlineSize: "text-[24px] sm:text-[26px]",
    artType: "wedding",
  },
  {
    id: "stress-buster-group",
    title: "For a Stress Buster Adventure",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#f4f7f7",
    innerBg: "#1b8a88",
    patternColor: "#147270",
    patternType: "lattice",
    headlineLines: ["IYC Travel", "Gift Card"],
    headlineColor: "#ffffff",
    headlineSize: "text-[24px] sm:text-[26px]",
    artType: "group-travel",
  },
  {
    id: "stress-buster-explorer",
    title: "For a Stress Buster Adventure",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#f4f7f7",
    innerBg: "#1d8c8a",
    patternColor: "#116967",
    patternType: "lattice",
    headlineLines: ["IYC Travel", "Gift Card"],
    headlineColor: "#ffffff",
    headlineSize: "text-[24px] sm:text-[26px]",
    artType: "couple-map",
  },
  {
    id: "window-seat-rivals",
    title: "Window Seat Rivals",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#f4a71c",
    innerBg: "#9f1c20",
    patternColor: "#b63414",
    patternType: "diamond",
    headlineLines: ["Favourite", "Sibling"],
    headlineColor: "#f8c94e",
    headlineSize: "text-[30px] sm:text-[32px]",
    artType: "trophy",
  },
  {
    id: "birthday-special",
    title: "Baar Baar Din Ye Aaye",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#6c4899",
    innerBg: "#ece6dc",
    patternColor: "#a88bd1",
    patternType: "star",
    headlineLines: ["It's your", "BIRTHDAY"],
    headlineColor: "#7f4f9c",
    topLineColor: "#e67ca3",
    headlineSize: "text-[28px] sm:text-[30px]",
    artType: "birthday",
  },
  {
    id: "hum-saath-saath-hai",
    title: "Travel Together!",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#e39f21",
    innerBg: "#4a4aa5",
    patternColor: "#7b4319",
    patternType: "diamond",
    headlineLines: ["Hum saath", "saath hai!"],
    headlineColor: "#fbbf24",
    headlineSize: "text-[26px] sm:text-[28px]",
    artType: "family",
  },
  {
    id: "ishq-vishq",
    title: "Love is in the Air",
    kicker: "Gift Card",
    amountLabel: "Custom Amount",
    outerBg: "#db3e66",
    innerBg: "#f6b7cc",
    patternColor: "#f39bb5",
    patternType: "petal",
    headlineLines: ["ISHQ", "VISHQ"],
    headlineColor: "#b91c2b",
    headlineSize: "text-[38px] sm:text-[40px]",
    artType: "couple-love",
  },
  {
    id: "wonder-woman",
    title: "Wonder Woman",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#cf505c",
    innerBg: "#ece3d7",
    patternColor: "#f0b4bc",
    patternType: "lattice",
    headlineLines: ["Ja Simran", "JEE LE APNI", "ZINDAGI"],
    headlineColor: "#c9431d",
    topLineColor: "#1d5d7a",
    headlineSize: "text-[24px] sm:text-[25px]",
    artType: "solo-woman",
  },
  {
    id: "new-year-passport",
    title: "New Year, New Passport Stamps",
    kicker: null,
    amountLabel: "Custom Amount",
    outerBg: "#e3b34c",
    innerBg: "#1d2730",
    patternColor: "#403116",
    patternType: "diamond",
    headlineLines: ["NEW YEAR,", "Picture abhi baaki", "hai mere dost!"],
    headlineColor: "#f3c75a",
    topLineColor: "#ffffff",
    headlineSize: "text-[24px] sm:text-[26px]",
    artType: "new-year",
  },
  {
    id: "tera-yaar-hoon-mai",
    title: "Adventure Partner for Life",
    kicker: "Gift Card",
    amountLabel: "Custom Amount",
    outerBg: "#f2d61f",
    innerBg: "#2b9091",
    patternColor: "#d9a90d",
    patternType: "scallop",
    headlineLines: ["Tera Yaar", "hoon mai!"],
    headlineColor: "#f5df33",
    headlineSize: "text-[28px] sm:text-[30px]",
    artType: "best-friends",
  },
];

export const giftCardSteps = [
  {
    number: "01",
    icon: "gift",
    title: "Select the vibe",
    description:
      "Pick from curated templates or brief us on the story you want the card to tell.",
  },
  {
    number: "02",
    icon: "mail",
    title: "Personalise the message",
    description:
      "Add heartfelt notes, brand assets, or QR-linked surprises for the recipient.",
  },
  {
    number: "03",
    icon: "star",
    title: "Load the balance",
    description:
      "Set the denomination, schedule the release, and confirm instant email delivery.",
  },
];

export const giftCardUseCases = [
  {
    icon: "calendar",
    title: "Milestones & celebrations",
    description:
      "Birthdays, anniversaries, farewells, and wedding surprises that feel truly cinematic.",
  },
  {
    icon: "users",
    title: "Corporate gifting",
    description:
      "Reward teams, woo clients, or craft tiered incentives for your high performers.",
  },
  {
    icon: "star",
    title: "Creator & influencer drops",
    description:
      "Partner with us for limited-edition experiences your community can unlock instantly.",
  },
  {
    icon: "gift",
    title: "Thoughtful thank-yous",
    description:
      "Send gratitude to mentors, investors, or inner circles with journeys they'll remember.",
  },
];

export const giftCardEssentials = [
  "Valid for 24 months from activation across all International Youth Club itineraries.",
  "Redeemable in parts—unused balances stay active until expiry.",
  "One active voucher per booking; stackable with bespoke offers on request.",
  "Non-refundable but transferable with concierge approval.",
  "Rapid assistance via our travel desk for bookings and upgrades.",
];

export const giftCardFaqs = [
  {
    question: "Can I customise the denomination?",
    answer:
      "Yes. Choose any value between ₹1,000 and ₹1,00,000 or create tiered bundles for larger teams.",
  },
  {
    question: "How do recipients receive the gift card?",
    answer:
      "Email delivery with interactive storytelling, scheduled exactly when you want recipients to be surprised.",
  },
  {
    question: "What if the trip exceeds the gift balance?",
    answer:
      "Recipients can top up the differential instantly via our payment link or get in touch for assistance.",
  },
  {
    question: "Do cards work for international trips?",
    answer:
      "Absolutely. Gift cards unlock both Indian and global escapes curated by our travel designers.",
  },
];

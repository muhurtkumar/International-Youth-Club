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

/* Place your gift card images in frontend/public/gift-cards/ matching each path below. */
export const giftCards = [
  {
    id: "band-baaja-baaraat",
    title: "Just Married, Now Let's Travel",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/band-baaja-baaraat.png",
  },
  {
    id: "stress-buster-group",
    title: "For a Stress Buster Adventure",
    kicker: "Gift Card",
    amountLabel: "Custom Amount",
    image: "/gift-cards/stress-buster-group.png",
  },
  {
    id: "stress-buster-explorer",
    title: "For a Stress Buster Adventure",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/stress-buster-explorer.png",
  },
  {
    id: "window-seat-rivals",
    title: "Window Seat Rivals",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/window-seat-rivals.png",
  },
  {
    id: "birthday-special",
    title: "Baar Baar Din Ye Aaye",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/birthday-special.png",
  },
  {
    id: "hum-saath-saath-hai",
    title: "Travel Together!",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/hum-saath-saath-hai.png",
  },
  {
    id: "ishq-vishq",
    title: "Love is in the Air",
    kicker: "Gift Card",
    amountLabel: "Custom Amount",
    image: "/gift-cards/ishq-vishq.png",
  },
  {
    id: "wonder-woman",
    title: "Wonder Woman",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/wonder-woman.png",
  },
  {
    id: "new-year-passport",
    title: "New Year, New Passport Stamps",
    kicker: null,
    amountLabel: "Custom Amount",
    image: "/gift-cards/new-year-passport.png",
  },
  {
    id: "tera-yaar-hoon-mai",
    title: "Adventure Partner for Life",
    kicker: "Gift Card",
    amountLabel: "Custom Amount",
    image: "/gift-cards/tera-yaar-hoon-mai.png",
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

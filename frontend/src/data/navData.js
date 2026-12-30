import {
  Home, TreePine, PlayCircle, Heart, ExternalLink, HeartHandshake, Users, Ticket, User,
  PlaneTakeoff, Sun, Globe, PartyPopper, Briefcase, Car, Bus, Rss, Mountain, Waves,
  Link2, Building2, MessageCircle, IndianRupee, CreditCard, Gift, PenTool, AlertTriangle,
  FileText, Shield, Ban, MapPin,
} from "lucide-react";

/* ---- Destinations: to add a country or city, just add an object/string. ---- */
export const destinations = {
  international: [
    { name: "Vietnam", slug: "vietnam", cities: ["Hanoi", "Ho Chi Minh City", "Da Nang", "Ha Long Bay"] },
    { name: "Bali", slug: "bali", cities: ["Ubud", "Seminyak", "Nusa Penida", "Uluwatu"] },
    { name: "Thailand", slug: "thailand", cities: ["Bangkok", "Phuket", "Krabi", "Chiang Mai"] },
    { name: "Philippines", slug: "philippines", cities: ["Manila", "El Nido", "Cebu", "Siargao"] },
    { name: "Australia", slug: "australia", cities: ["Sydney", "Melbourne", "Gold Coast"] },
    { name: "New Zealand", slug: "new-zealand", cities: ["Queenstown", "Auckland", "Rotorua"] },
  ],
  domestic: [
    { name: "Leh Ladakh", slug: "leh-ladakh", cities: ["Leh", "Nubra Valley", "Pangong", "Kargil"] },
    { name: "Himachal", slug: "himachal", cities: ["Manali", "Kasol", "Shimla", "Dharamshala"] },
    { name: "Spiti Valley", slug: "spiti", cities: ["Kaza", "Kibber", "Tabo"] },
    { name: "Meghalaya", slug: "meghalaya", cities: ["Shillong", "Cherrapunji", "Dawki"] },
    { name: "Uttarakhand", slug: "uttarakhand", cities: ["Rishikesh", "Auli", "Nainital"] },
    { name: "Sikkim", slug: "sikkim", cities: ["Gangtok", "Lachung", "Pelling"] },
  ],
};

/* ---- Top nav row (below logo). `menu` opens a destination dropdown. ---- */
export const mainNav = [
  { label: "Explore", href: "/explore", emoji: "🧭" },
  { label: "Upcoming Trips", href: "/upcoming", emoji: "🗓️" },
  { label: "Travel With Founders", menu: "founders", emoji: "🧳" },
  { label: "Christmas & NY Sale", href: "/sale", emoji: "🎄", badge: "Sale" },
  { label: "Testimonials", href: "/testimonials", emoji: "💛" },
  { label: "Best Sellers", menu: "best" },
  { label: "Domestic", menu: "domestic" },
  { label: "International", menu: "international" },
  { label: "Events & Festivals", href: "/events", emoji: "🎉" },
  { label: "Long Weekends", href: "/long-weekends", emoji: "😎" },
  { label: "Blogs", href: "/travel-blogs", emoji: "📌" },
];

export const founders = [
  { name: "Sanyam Sharma", href: "/founders/sanyam" },
  { name: "Sourabh Singh", href: "/founders/sourabh" },
];

/* ---- Side drawer. Sections render in order. ---- */
export const drawerSections = [
  { title: "Explore", items: [
    { label: "Home", href: "/", icon: Home },
    { label: "Christmas & New Year Sale", href: "/sale", icon: TreePine },
    { label: "Reels", href: "/reels", icon: PlayCircle },
    { label: "Testimonials", href: "/testimonials", icon: Heart },
    { label: "Sale Offers", href: "/offers", icon: ExternalLink },
    { label: "About Us", href: "/about-us", icon: HeartHandshake },
    { label: "Who Travel With Us", href: "/who", icon: Users },
    { label: "What We Offer", href: "/what-we-offer", icon: Ticket },
  ]},
  { title: "Travel With Founders", items: founders.map((f) => ({ label: f.name, href: f.href, icon: User })) },
  { title: "For You", items: [
    { label: "Upcoming Trips", href: "/upcoming", icon: PlaneTakeoff },
    { label: "Summer Destinations", href: "/summer", icon: Sun },
    { label: "Experiential Trips", href: "/experiential", icon: Globe },
    { label: "Events & Festivals", href: "/events", icon: PartyPopper },
    { label: "Honeymoon Trips", href: "/honeymoon", icon: HeartHandshake },
    { label: "Corporate Tours", href: "/corporate", icon: Briefcase },
    { label: "Weekend Trips", href: "/weekend", icon: Car },
    { label: "Long Weekend Trips", href: "/long-weekends", icon: Bus },
    { label: "Testimonials", href: "/testimonials", icon: Heart },
    { label: "Travel Blogs", href: "/travel-blogs", icon: Rss },
  ]},
  // Auto-built from `destinations`, so new countries show up here too.
  { title: "International Tours", items: destinations.international.map((d) => ({ label: `${d.name} Tour`, href: `/tours/${d.slug}`, icon: MapPin })) },
  { title: "Domestic Tours", items: destinations.domestic.map((d) => ({ label: `${d.name} Tour`, href: `/tours/${d.slug}`, icon: Mountain })) },
  { title: "More", items: [
    { label: "Linktree", href: "https://linktr.ee/iyctravel", icon: Link2, external: true },
    { label: "Careers", href: "/careers", icon: Building2 },
    { label: "Contact Us", href: "/contact-us", icon: MessageCircle },
    { label: "Payment", href: "/payment", icon: IndianRupee },
    { label: "No Cost EMI", href: "/emi", icon: CreditCard },
    { label: "Gift Cards", href: "/gift-cards", icon: Gift },
    { label: "Write for Us", href: "/write-for-us", icon: PenTool },
    { label: "Disclaimer", href: "/disclaimer", icon: AlertTriangle },
    { label: "Terms & Conditions", href: "/terms", icon: FileText },
    { label: "Privacy Policy", href: "/privacy", icon: Shield },
    { label: "Cancellation Policy", href: "/cancellation", icon: Ban },
  ]},
];

export const quickChips = [
  { label: "Nepal", emoji: "🔥" }, { label: "Vietnam" },
  { label: "Long weekends" }, { label: "Upcoming trips" },
];

export const searchHints = ["Vietnam", "Bali", "Ladakh", "Meghalaya", "Thailand"];
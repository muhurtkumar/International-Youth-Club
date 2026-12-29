import heroTerracesImg from "../assets/sale/monsoon_banner.avif";

import thailandBoatImg from "../assets/sale/thailand.avif";
import nepalStupaImg from "../assets/sale/nepal.avif";
import kenyaSafariImg from "../assets/sale/kenya.avif";
import ladakhNightCampImg from "../assets/sale/thailand.avif";
import kedarnathGroupImg from "../assets/sale/thailand.avif";
import zanskarExpeditionImg from "../assets/sale/thailand.avif";

import spitiWinterImg from "../assets/what-we-offer/spitiWinter.avif";
import spitiBikersImg from "../assets/what-we-offer/spitibikers.avif";
import ladakhRidersImg from "../assets/what-we-offer/ladakh-riders.avif";
import ladakhPassImg from "../assets/what-we-offer/ladakh-pass.avif";
import northernLightsImg from "../assets/what-we-offer/northern-lights.avif";
import laTomatinaImg from "../assets/what-we-offer/LaTomatina.avif";
import mountainsImg from "../assets/what-we-offer/mountains.avif";
import trailsImg from "../assets/what-we-offer/trails.avif";
import hanoiImg from "../assets/Blogs/hanoi.avif";
import annapurnaImg from "../assets/Blogs/annapurna.avif";
import bhutanImg from "../assets/Blogs/first-international-trip.avif";
import cheapestImg from "../assets/Blogs/cheapest-countries.avif";

export const SALE_HERO_IMAGE = heroTerracesImg;
export const SALE_WHATSAPP_BASE = "https://wa.me/917827956046";
export const SALE_PHONE_HREF = "tel:+917827956046";

const GST = "per person + 5% GST";
const TCS = "per person + 5% GST + 2% TCS";

export const whyBookBullets = [
  {
    label: "Significant savings",
    detail: "Direct discounts of up to ₹20,000 on selected domestic and international departures.",
  },
  {
    label: "Premium experiences",
    detail: "Zero compromise on boutique stays, local captains, or route safety despite lower sale rates.",
  },
  {
    label: "Diverse destinations",
    detail: "Choose from international adventures, Himalayan biking circuits, and sacred valley treks.",
  },
  {
    label: "Expert-curated itineraries",
    detail: "Routes personally scouted by our in-house planners for balanced pacing and hidden gems.",
  },
  {
    label: "Community-based travel",
    detail: "Solo-friendly youth batches designed for safe, authentic, and memorable group travel.",
  },
  {
    label: "Flexible options",
    detail: "Multiple departure dates across seasons plus easy No-Cost EMI and batch guidance.",
  },
];

export const collectionHighlights = [
  {
    title: "International Adventures",
    description:
      "Save on handpicked departures including Japan, Spain, Bali, Vietnam, Bhutan, and Russia. Explore diverse cultures, cuisines, and landscapes at discounted community rates.",
  },
  {
    title: "Spiti Valley Expeditions",
    description:
      "Experience India's high-altitude cold desert at reduced prices. Snow convoys, remote monasteries, starlit homestays, and dramatic mountain passes await you.",
  },
  {
    title: "Ladakh Bike Expeditions",
    description:
      "Conquer legendary Himalayan passes including Umling La, Hanle, and Khardung La on our supported motorcycle journeys with captain-led mechanic backup.",
  },
  {
    title: "Ladakh Tours",
    description:
      "Explore Pangong Lake, Nubra Valley, Turtuk, and dark-sky stargazing camps with special sale pricing on our complete SUV tour packages.",
  },
  {
    title: "Sacred Himalayan Treks",
    description:
      "Trek to serene high-altitude destinations like Kedarnath, Tungnath, Annapurna Base Camp, and Kashmir valleys at exclusive seasonal rates.",
  },
];

export const whyChooseBullets = [
  "1000+ successfully completed group trips with 4.9-star community ratings",
  "Expert travel planners and trained trip captains with deep destination knowledge",
  "Hand-picked accommodations, verified drivers, and trusted local partnerships",
  "Group-based, solo-friendly, community-focused travel experiences",
  "Transparent pricing with clear tax notes and no hidden charges",
  "Dedicated customer support on WhatsApp and phone throughout your journey",
];

export const saleTripCarousels = [
  {
    id: "international",
    title: "International Adventures on Sale",
    subtitle: "Explore exotic destinations at unbeatable prices",
    trips: [
      {
        slug: "thailand-backpacking-adventure",
        title: "Thailand Backpacking Trip – Thailand adventure tour",
        destination: "Thailand",
        date: "2027-01-20",
        moreDates: 0,
        days: 7,
        rating: 4.9,
        reviews: 100,
        price: 67999,
        tax: TCS,
        images: [thailandBoatImg],
      },
      {
        slug: "nepal-tour-kathmandu-pokhara",
        title: "7 Days Nepal Tour Package – Kathmandu, Pokhara & Mustang",
        destination: "Nepal",
        date: "2027-01-23",
        moreDates: 1,
        days: 7,
        rating: 4.9,
        reviews: 100,
        price: 34999,
        tax: TCS,
        images: [nepalStupaImg],
      },
      {
        slug: "kenya-big-five-safari",
        title: "Kenya Big Five Safari: A Special Batch Hosted by Sourabh",
        destination: "Kenya",
        date: "2027-03-13",
        moreDates: 1,
        days: 7,
        rating: 4.9,
        reviews: 100,
        price: 200999,
        oldPrice: 213999,
        earlyBird: true,
        tax: TCS,
        images: [kenyaSafariImg],
      },
      {
        slug: "north-vietnam",
        title: "The North Vietnam Route: Hanoi, Ha Long Bay & Sapa",
        destination: "Vietnam",
        date: "2027-01-18",
        moreDates: 2,
        days: 10,
        rating: 4.9,
        reviews: 100,
        price: 89999,
        oldPrice: 99999,
        earlyBird: true,
        tax: TCS,
        images: [hanoiImg],
      },
      {
        slug: "bhutan-road-trip",
        title: "7 Days Bhutan Road Trip: Thimphu, Punakha & Paro",
        destination: "Bhutan",
        date: "2027-02-12",
        moreDates: 1,
        days: 7,
        rating: 4.9,
        reviews: 48,
        price: 32999,
        oldPrice: 38999,
        tax: TCS,
        images: [bhutanImg],
      },
      {
        slug: "spain-la-tomatina",
        title: "Spain & La Tomatina: Barcelona, Valencia & Coastal Escapes",
        destination: "Spain",
        date: "2027-08-22",
        moreDates: 0,
        days: 8,
        rating: 4.9,
        reviews: 64,
        price: 139999,
        oldPrice: 152999,
        earlyBird: true,
        tax: TCS,
        images: [laTomatinaImg],
      },
      {
        slug: "russia-northern-lights",
        title: "Russia in Winter: Moscow, Murmansk Aurora & St Petersburg",
        destination: "Russia",
        date: "2027-01-14",
        moreDates: 1,
        days: 9,
        rating: 4.9,
        reviews: 34,
        price: 174999,
        oldPrice: 194999,
        tax: TCS,
        images: [northernLightsImg],
      },
      {
        slug: "bali-escape",
        title: "Bali Beach, Cliffs & Culture Backpacking Escape",
        destination: "Bali",
        date: "2027-02-20",
        moreDates: 2,
        days: 6,
        rating: 4.8,
        reviews: 150,
        price: 54999,
        oldPrice: 59999,
        tax: TCS,
        images: [cheapestImg],
      },
    ],
  },
  {
    id: "spiti",
    title: "Spiti Valley Expeditions on Sale",
    subtitle: "Experience India's hidden cold desert at reduced prices",
    trips: [
      {
        slug: "spiti-valley-backpacking",
        title: "Spiti Valley Backpacking Trip",
        destination: "Spiti Valley",
        date: null,
        days: 7,
        rating: 4.8,
        reviews: 40,
        price: 18999,
        oldPrice: 20999,
        tax: GST,
        images: [spitiWinterImg],
      },
      {
        slug: "spiti-valley-short-circuit",
        title: "Spiti Valley Short Circuit - Bike Backpacking Trip",
        destination: "Spiti Valley",
        date: null,
        days: 6,
        rating: 4.6,
        reviews: 50,
        price: 17999,
        oldPrice: 19999,
        tax: GST,
        images: [spitiBikersImg],
      },
    ],
  },
  {
    id: "ladakh-bike",
    title: "Ladakh Bike Expeditions on Sale",
    subtitle: "Conquer legendary mountain passes on your motorcycle journey",
    trips: [
      {
        slug: "ladakh-umling-la-hanle",
        title: "Ladakh Umling La Trip: Leh to Leh via Hanle & Tso Moriri",
        destination: "Ladakh",
        date: "2027-05-31",
        moreDates: 0,
        days: 9,
        rating: 4.9,
        reviews: 100,
        price: 32999,
        oldPrice: 38999,
        earlyBird: true,
        tax: GST,
        images: [ladakhNightCampImg],
      },
      {
        slug: "ladakh-srinagar-manali-12-days",
        title: "Ultimate Ladakh Bike Trip Srinagar to Manali | 12 Days",
        destination: "Ladakh",
        date: null,
        days: 12,
        rating: 5,
        reviews: 10,
        price: 42999,
        oldPrice: 48999,
        tax: GST,
        images: [ladakhRidersImg],
      },
      {
        slug: "ladakh-tour-umling-la-11-days",
        title: "11 Days Ladakh Tour Package with Umling La - Manali - Leh - Srinagar",
        destination: "Ladakh",
        date: null,
        days: 11,
        rating: 4.9,
        reviews: 100,
        price: 37999,
        oldPrice: 43999,
        tax: GST,
        images: [ladakhPassImg],
      },
    ],
  },
  {
    id: "sacred-himalayan",
    title: "Sacred Himalayan Adventures on Sale",
    subtitle: "Spiritual journeys and high-altitude expeditions at special prices",
    trips: [
      {
        slug: "kedarnath-yatra-delhi-june",
        title: "Kedarnath Yatra from Delhi: Special June 2027 Batches",
        destination: "Kedarnath",
        date: "2027-06-02",
        moreDates: 2,
        days: 6,
        rating: 5,
        reviews: 40,
        price: 20999,
        oldPrice: 22999,
        earlyBird: true,
        tax: GST,
        images: [kedarnathGroupImg, trailsImg, mountainsImg, annapurnaImg],
      },
      {
        slug: "leh-ladakh-turtuk-nubra-pangong",
        title: "7 Days Leh Ladakh Tour Package With Turtuk - Nubra - Pangong",
        destination: "Leh Ladakh",
        date: null,
        days: 7,
        rating: 4.9,
        reviews: 100,
        price: 27999,
        oldPrice: 32999,
        tax: GST,
        images: [ladakhRidersImg],
      },
      {
        slug: "zanskar-valley-expedition",
        title: "Zanskar Valley Expedition 2026",
        destination: "Zanskar",
        date: null,
        days: 7,
        rating: 4.9,
        reviews: 60,
        price: 24999,
        oldPrice: 29999,
        tax: GST,
        images: [zanskarExpeditionImg],
      },
      {
        slug: "annapurna-base-camp-trek",
        title: "Annapurna Base Camp Himalayan Trek: Nepal Edition",
        destination: "Nepal",
        date: "2027-03-14",
        moreDates: 1,
        days: 10,
        rating: 4.9,
        reviews: 55,
        price: 39999,
        oldPrice: 44999,
        tax: TCS,
        images: [annapurnaImg],
      },
    ],
  },
];

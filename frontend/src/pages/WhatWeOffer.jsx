import OfferHero from "../components/what-we-offer/OfferHero";
import OfferHighlights from "../components/what-we-offer/OfferHighlights";
import OfferExperiences from "../components/what-we-offer/OfferExperiences";

export default function WhatWeOffer() {
  return (
    <main className="bg-[#050505]">
      <OfferHero />
      <OfferHighlights />
      <OfferExperiences />
    </main>
  );
}

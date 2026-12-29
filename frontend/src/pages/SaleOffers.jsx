import { useState } from "react";
import SaleOffersHero from "../components/SaleOffers/SaleOffersHero";
import AboutOffersCard from "../components/SaleOffers/AboutOffersCard";
import SaleTripCarousel from "../components/SaleOffers/SaleTripCarousel";
import { saleTripCarousels } from "../data/saleOffersData";

export default function SaleOffers() {
  const [selectedOffer, setSelectedOffer] = useState(null);

  return (
    <main className="bg-neutral-50/70 pb-16 sm:pb-20">
      <SaleOffersHero />
      <AboutOffersCard />
      {saleTripCarousels.map((section) => (
        <SaleTripCarousel key={section.id} section={section} />
      ))}
    </main>
  );
}

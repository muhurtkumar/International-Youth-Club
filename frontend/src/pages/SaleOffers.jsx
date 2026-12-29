import { useState } from "react";
import SaleOffersHero from "../components/SaleOffers/SaleOffersHero";
import AboutOffersCard from "../components/SaleOffers/AboutOffersCard";
// import SalePackagesSection from "../components/SaleOffers/SalePackagesSection";
import SaleExpertCta from "../components/SaleOffers/SaleExpertCta";
// import OfferDetailsModal from "../components/SaleOffers/OfferDetailsModal";

export default function SaleOffers() {
  const [selectedOffer, setSelectedOffer] = useState(null);

  return (
    <main className="bg-neutral-50/70">
      <SaleOffersHero />
      <AboutOffersCard />
      {/* <SalePackagesSection onSelectOffer={setSelectedOffer} /> */}
      <SaleExpertCta />
      {/* <OfferDetailsModal
        key={selectedOffer?.slug ?? "closed"}
        offer={selectedOffer}
        onClose={() => setSelectedOffer(null)}
      /> */}
    </main>
  );
}

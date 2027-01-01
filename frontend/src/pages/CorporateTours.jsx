import CorporateHero from "../components/corporate-tours/CorporateHero";
import CorporatePhilosophy from "../components/corporate-tours/CorporatePhilosophy";
import heroBanner from "../assets/corporate-tours/hero-banner.avif";
import CorporatePackagesOverview from "../components/corporate-tours/CorporatePackagesOverview";


export default function CorporateTours() {
  return (
    <main>
      <CorporateHero bgImage={heroBanner} />
      <CorporatePhilosophy />
      <CorporatePackagesOverview />
    </main>
  );
}


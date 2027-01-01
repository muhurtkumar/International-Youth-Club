import CorporateHero from "../components/corporate-tours/CorporateHero";
import CorporatePhilosophy from "../components/corporate-tours/CorporatePhilosophy";
import heroBanner from "../assets/corporate-tours/hero-banner.avif";
import CorporatePackagesOverview from "../components/corporate-tours/CorporatePackagesOverview";
import CorporateServices from "../components/corporate-tours/CorporateServices";
import CorporateExperiences from "../components/corporate-tours/CorporateExperiences";


export default function CorporateTours() {
  return (
    <main>
      <CorporateHero bgImage={heroBanner} />
      <CorporatePhilosophy />
      <CorporatePackagesOverview />
      <CorporateServices />
      <CorporateExperiences />
    </main>
  );
}


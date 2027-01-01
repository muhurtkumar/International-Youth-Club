import CorporateHero from "../components/corporate-tours/CorporateHero";
import CorporatePhilosophy from "../components/corporate-tours/CorporatePhilosophy";
import heroBanner from "../assets/corporate-tours/hero-banner.avif";

export default function CorporateTours() {
  return (
    <main>
      <CorporateHero bgImage={heroBanner} />
      <CorporatePhilosophy />
    </main>
  );
}


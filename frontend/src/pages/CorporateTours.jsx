import CorporateHero from "../components/corporate-tours/CorporateHero";
import heroBanner from "../assets/corporate-tours/hero-banner.avif";

export default function CorporateTours() {
  return (
    <main>
      <CorporateHero bgImage={heroBanner} />
    </main>
  );
}
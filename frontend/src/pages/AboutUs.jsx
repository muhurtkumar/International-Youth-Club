import AboutHero from "../components/about-us/AboutHero";
import AboutIntro from "../components/about-us/AboutIntro";
import AboutStats from "../components/about-us/AboutStats";
import AboutManifesto from "../components/about-us/AboutManifesto";
import AboutTeam from "../components/about-us/AboutTeam";
import AboutFaq from "../components/about-us/AboutFaq";
import AboutConfidence from "../components/about-us/AboutConfidence";

export default function AboutUs() {
  return (
    <main className="bg-white">
      <AboutHero />
      <AboutIntro />
      <AboutStats />
      <AboutManifesto />
      <AboutTeam />
      <AboutFaq />
      <AboutConfidence />
    </main>
  );
}

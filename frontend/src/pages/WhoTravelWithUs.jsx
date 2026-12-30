import WhoHero from "../components/who-travel-with-us/WhoHero";
import TravelerSpotlight from "../components/who-travel-with-us/TravelerSpotlight";
import { notableTravelers } from "../data/notableTravelers";

export default function WhoTravelWithUs() {
  const featured = notableTravelers[0];

  return (
    <main className="relative overflow-hidden bg-[#050505] text-white">
      {/* Unified faint portrait backdrop behind hero and spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={featured.backdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="mx-auto h-full w-full max-w-[1100px] scale-110 object-cover object-center opacity-[0.14] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/30 to-[#050505]" />
      </div>

      <div className="relative z-10">
        <WhoHero />
        <TravelerSpotlight traveler={featured} />
      </div>
    </main>
  );
}

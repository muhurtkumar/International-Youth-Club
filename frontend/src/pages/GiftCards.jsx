import GiftCardsHero from "../components/GiftCards/GiftCardsHero";
import GiftCardsStats from "../components/GiftCards/GiftCardsStats";
import TravelGiftCapsule from "../components/GiftCards/TravelGiftCapsule";
import GiftCardsGrid from "../components/GiftCards/GiftCardsGrid";
import HowItWorks from "../components/GiftCards/HowItWorks";
import GiftCardUseCases from "../components/GiftCards/GiftCardUseCases";
import GiftCardEssentials from "../components/GiftCards/GiftCardEssentials";
import GiftCardFaq from "../components/GiftCards/GiftCardFaq";

export default function GiftCards() {
  return (
    <main className="bg-neutral-50/60 ">
      <GiftCardsHero />
      <GiftCardsStats />
      <TravelGiftCapsule />
      <GiftCardsGrid />
      <HowItWorks />
      <GiftCardUseCases />
      <GiftCardEssentials />
      <GiftCardFaq />
    </main>
  );
}


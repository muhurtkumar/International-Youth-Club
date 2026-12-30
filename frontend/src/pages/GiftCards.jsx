import GiftCardsHero from "../components/GiftCards/GiftCardsHero";
import GiftCardsStats from "../components/GiftCards/GiftCardsStats";
import TravelGiftCapsule from "../components/GiftCards/TravelGiftCapsule";

export default function GiftCards() {
  return (
    <main className="bg-neutral-50/60 pb-20 sm:pb-24">
      <GiftCardsHero />
      <GiftCardsStats />
      <TravelGiftCapsule />
    </main>
  );
}

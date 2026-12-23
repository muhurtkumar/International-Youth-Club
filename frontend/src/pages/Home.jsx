import Hero from "../components/home/Hero";
import FindYourNextTrip from "../components/ui/FindYourNextTrip";
import DestinationBannerCarousel from "../components/home/DestinationBannerCarousel";
import HeroVideo from "../components/home/HeroVideo";
import MenuDrawer from "../components/ui/MenuDrawer";
import DestinationCarousel from "../components/home/DestinationCarousel";
import VisaAssistance from "../components/home/VisaAssistance";
import TravelRevolution from "../components/home/TravelRevolution";


export default function Home() {        
    return (
        <>
            <HeroVideo />
            <MenuDrawer/>
            <Hero />
            <FindYourNextTrip />    
            <DestinationBannerCarousel />
            <DestinationCarousel/>
            <VisaAssistance/>
            <TravelRevolution/>
        </>
    );
}
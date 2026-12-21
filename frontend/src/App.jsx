import { useState, useCallback, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FloatingButtons from "./components/FloatingButtons";
import ErrorBoundary from "./components/ErrorBoundary";
import Page from "./pages/Page";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import WhatWeOffer from "./pages/WhatWeOffer";
import FindYourNextTrip from "./components/FindYourNextTrip";
import UpcomingCommunityTrips from "./components/UpcomingCommunityTrips";
import DestinationBannerCarousel from "./components/DestinationBannerCarousel";
import DestinationCarousel from "./components/DestinationCarousel";
import VisaAssistance from "./components/VisaAssistance";
import TravelRevolution from "./components/TravelRevolution";
import UnspokenAgreement from "./components/UnspokenAgreement";
import { worldAdventures, domesticGetaways } from "./data/destinations";
import Footer from "./components/Footer";
import ExploreTrips from "./pages/ExploreTrips";

const MenuDrawer = lazy(() => import("./components/MenuDrawer"));

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = useCallback(() => setMenuOpen(false), []);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Start every new page at the top
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // Makes every internal link (href="/something") switch pages without a full reload
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  return (
    <>
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <FindYourNextTrip />
              <UpcomingCommunityTrips />
              <DestinationBannerCarousel />
              <DestinationCarousel
                id="world-adventures-title"
                titlePrefix="World"
                titleRest=" Adventures"
                subtitle="Embark on unforgettable journeys across continents."
                items={worldAdventures}
                viewAllHref="/international"
                viewAllLabel="View All"
              />
              <DestinationCarousel
                id="domestic-getaways-title"
                titlePrefix="Dom"
                titleRest="estic Getaways"
                subtitle="Explore beautiful destinations within the country."
                items={domesticGetaways}
                viewAllHref="/india"
                viewAllLabel="View All"
              />
              <VisaAssistance />
              <TravelRevolution />
              <UnspokenAgreement />
            </>
          }
        />
        <Route path="/explore" element={<ExploreTrips />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/what-we-offer" element={<WhatWeOffer />} />
        {/* Add real pages ABOVE the catch-all, e.g.*/}
        <Route path="*" element={<Page />} />
      </Routes>

      <Footer />
      <FloatingButtons />
      {menuOpen && (
        <Suspense fallback={null}>
          <MenuDrawer open={menuOpen} onClose={close} />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
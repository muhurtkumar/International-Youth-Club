import { useState, useCallback, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Home from "./pages/Home";
import FloatingButtons from "./components/ui/FloatingButtons";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import Page from "./pages/Page";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import WhatWeOffer from "./pages/WhatWeOffer";
import Disclaimer from "./pages/Disclaimer";
import TermsAndConditions from "./pages/TermsAndConditions";
import Support from "./pages/Support";
import Privacy from "./pages/Privacy";
import Cancellation from "./pages/Cancellation";
import Footer from "./components/Footer";
import BookNow from "./pages/BookNow";
import ExploreTrips from "./pages/ExploreTrips";
import Careers from "./pages/Careers";
import JobDetails from "./pages/JobDetails";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import Payment from "./pages/Payment";
import WriteForUs from "./pages/WriteForUs";
import SaleOffers from "./pages/SaleOffers";
import GiftCards from "./pages/GiftCards";
import WhoTravelWithUs from "./pages/WhoTravelWithUs";
import CorporateTours from "./pages/CorporateTours";
import TripDetails from "./pages/TripDetails";

const MenuDrawer = lazy(() => import("./components/ui/MenuDrawer"));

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
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<ExploreTrips />} /> 
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/book-now" element={<BookNow />} />
        <Route path="/what-we-offer" element={<WhatWeOffer />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cancellation" element={<Cancellation />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:jobSlug" element={<JobDetails />} />
        <Route path="/travel-blogs" element={<Blogs />} />
        <Route path="/travel-blogs/:slug" element={<BlogDetails />} />
        <Route path="/sale/offers" element={<SaleOffers />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/write-for-us" element={<WriteForUs />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/who-travel-with-us" element={<WhoTravelWithUs />} />
        <Route path="*" element={<Page />} />
        <Route path="/who-travel-with-us" element={<WhoTravelWithUs />} />
        <Route path="/corporate-tours" element={<CorporateTours />} />
        <Route path="/trips/:slug" element={<TripDetails />} />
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
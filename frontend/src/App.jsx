import { useState, useCallback, lazy, Suspense } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ErrorBoundary from "./components/ErrorBoundary";
import FloatingButtons from "./components/FloatingButtons";

// Drawer is only needed after a click, so load it lazily (smaller first load).
const MenuDrawer = lazy(() => import("./components/MenuDrawer"));

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = useCallback(() => setMenuOpen(false), []);
  return (
    <ErrorBoundary>
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} />
      <Hero />
      <FloatingButtons />
      {menuOpen && (
        <Suspense fallback={null}>
          <MenuDrawer open={menuOpen} onClose={close} />
        </Suspense>
      )}
    </ErrorBoundary>
  );
}

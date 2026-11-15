import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { usePosts } from "./hooks/usePosts";
import { useLanguage } from "./i18n/context";
import LanguageProvider from "./i18n/LanguageProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import PostPage from "./pages/PostPage";
import About from "./pages/About";
import Career from "./pages/Career";
import References from "./pages/References";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function AppShell() {
  const postsState = usePosts();
  const { t } = useLanguage();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <a href="#main" className="skip-link">
          {t.nav.skip}
        </a>
        <Navbar />
        <main id="main" className="main">
          <Routes>
            <Route path="/" element={<Home state={postsState} />} />
            <Route path="/post/:id" element={<PostPage state={postsState} />} />
            <Route path="/about" element={<About />} />
            <Route path="/career" element={<Career />} />
            <Route path="/references" element={<References />} />
            <Route path="/credentials" element={<Navigate to="/references" replace />} />
            <Route path="/contact" element={<Contact />} />
            {/* Old URL kept so existing links keep working. */}
            <Route path="/proff" element={<Navigate to="/career" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Analytics />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

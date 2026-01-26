import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Safety from "./pages/Safety";
import FAQ from "./pages/FAQ";
import Terms from "./pages/Terms";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* future routes */}
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/safety/" element={<Safety />} />
        <Route path="/terms/" element={<Terms />} />
      </Routes>

      {/* GLOBAL COMPONENTS */}
      <ScrollToTop />
    </>
  );
};

export default App;
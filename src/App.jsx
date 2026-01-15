import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import FAQ from "./pages/FAQ";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* future routes */}
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />

      </Routes>

      {/* GLOBAL COMPONENTS */}
      <ScrollToTop />
    </>
  );
};

export default App;
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./components/chrome";
import { Hero } from "./components/sections";
import { Feelings } from "./components/feelings";
import { OceanPromo } from "./components/ocean-promo";
import { About } from "./components/about";
import { Pricing } from "./components/pricing";
import { Faq } from "./components/faq";
import { Footer } from "./components/footer";
import "@fontsource-variable/golos-text";
import "@fontsource/cormorant-garamond/cyrillic-400.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/cyrillic-500.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "./style.css";

function App() {
  const [menu, setMenu] = useState(false);
  function book() {
    setMenu(false);
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <>
      <a className="skip" href="#main">
        Перейти к содержимому
      </a>
      <Header menu={menu} setMenu={setMenu} book={book} />
      <main id="main">
        <Hero book={book} />
        <Feelings book={book} />
        <OceanPromo />
        <About />
        <Pricing book={book} />
        <Faq />
        <span id="footer-trigger" aria-hidden="true" />
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

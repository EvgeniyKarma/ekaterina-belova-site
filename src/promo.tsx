import { createRoot } from "react-dom/client";
import "@fontsource/cormorant-garamond/cyrillic-500.css";
import "@fontsource-variable/golos-text";
import { OceanPromo } from "./components/ocean-promo";
import "./promo-page.css";

createRoot(document.getElementById("root")!).render(
  <main>
    <OceanPromo headingLevel="h1" />
  </main>,
);

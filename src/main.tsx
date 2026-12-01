import { useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { profile } from "./content";
import { Header } from "./components/chrome";
import { Hero } from "./components/sections";
import { Feelings } from "./components/feelings";
import { OceanPromo } from "./components/ocean-promo";
import { About } from "./components/about";
import { Pricing } from "./components/pricing";
import { Faq } from "./components/faq";
import { Footer } from "./components/footer";
import { CloseIcon, CopyButton } from "./components/ui";
import "@fontsource-variable/golos-text";
import "@fontsource/cormorant-garamond/cyrillic-400.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/cyrillic-500.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "./style.css";

function App() {
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  useEffect(() => {
    if (modal) {
      dialog.current?.showModal();
      if (dialog.current) dialog.current.scrollTop = 0;
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
      const opener = trigger.current;
      if (opener?.isConnected) opener.focus();
      else if (opener)
        document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);
  function book() {
    trigger.current = document.activeElement as HTMLElement | null;
    setMenu(false);
    setCopied(false);
    setCopyError(false);
    setModal(true);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.message);
      setCopied(true);
      setCopyError(false);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 4000);
    } catch {
      setCopyError(true);
    }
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
      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby="dialog-title"
        onCancel={() => setModal(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(false);
        }}
      >
        <div className="dialog-content">
          <button
            className="dialog-close"
            onClick={() => setModal(false)}
            aria-label="Закрыть диалог"
          >
            <CloseIcon />
          </button>
          <h2 id="dialog-title">Первый шаг — просто написать</h2>
          <p className="dialog-status">Демонстрационный проект</p>
          <p>
            Это демонстрационный сайт вымышленного психолога. Настоящая запись
            пока недоступна, и данные никуда не отправляются.
          </p>
          <p>
            В рабочей версии здесь откроется мессенджер специалиста. Сейчас
            можно скопировать пример первого сообщения.
          </p>
          <blockquote>{profile.message}</blockquote>
          <CopyButton copy={copy} copied={copied} />
          <span className="sr-only" role="status">
            {copied ? "Сообщение скопировано" : ""}
          </span>
          {copyError && (
            <p role="status">Выделите и скопируйте текст сообщения вручную.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

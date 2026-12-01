import { useEffect, useState } from "react";
import { AnimatedHeading } from "./animated-heading";
import "./footer.css";

export function Footer() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const marker = document.getElementById("footer-trigger");
    if (!marker) return;
    const check = () => {
      if (marker.getBoundingClientRect().top <= window.innerHeight * 0.7) setVisible(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, []);
  return (
    <footer className="site-footer" id="contacts">
      <div className="footer-content">
        <div className="footer-card">
          <AnimatedHeading id="footer-title" className="footer-title" lines={["Давайте учиться", "управлять своей", "жизнью"]} enabled={visible} />
          <div className="footer-card-bottom">
            <p>Свяжитесь со мной удобным способом. Мы подберём формат консультации и согласуем время первой встречи.</p>
            <div className="footer-messengers" aria-label="Демонстрационные способы связи">
              <span>Telegram</span><span>WhatsApp</span><span>Max</span>
            </div>
          </div>
        </div>
        <div className="footer-identity"><p className="footer-signature">Екатерина Белова</p><p className="footer-phone">+7 923 567-78-90</p></div>
        <div className="footer-legal"><span>Политика конфиденциальности</span><span>Согласие на обработку данных</span><span className="footer-mobile-requisites">Реквизиты</span></div>
        <div className="footer-credit"><span className="footer-desktop-requisites">Реквизиты</span><span>Разработка сайта: <a href="https://jenyakarma.ru" target="_blank" rel="noopener noreferrer">Женя.Карма</a></span></div>
      </div>
    </footer>
  );
}

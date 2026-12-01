import { BookingButton } from "./ui";
import { AnimatedHeading } from "./animated-heading";
import { useCardReveal } from "./use-card-reveal";
import "./pricing.css";

const sessions = [
  {
    name: "Индивидуальная",
    description:
      "Работа с личными переживаниями, отношениями, эмоциональными трудностями и\u00a0жизненными кризисами.",
    price: "2\u00a0500\u00a0₽",
  },
  {
    name: "Семейная",
    description:
      "Совместная работа с партнёрами или членами семьи над конфликтами и трудностями в\u00a0отношениях.",
    price: "4\u00a0000\u00a0₽",
  },
];

export function Pricing({ book }: { book: () => void }) {
  const cards = useCardReveal();
  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <header className="pricing-header">
        <AnimatedHeading
          id="pricing-title"
          className="pricing-title"
          lines={["Форматы и", "стоимость"]}
          fontWeight={500}
        />
        <p>
          Вы можете обратиться за разовой консультацией или выбрать длительную
          работу. Формат и&nbsp;периодичность встреч мы определим{" "}
          <span className="pricing-mobile-nowrap">в зависимости</span> от вашего
          запроса.
        </p>
      </header>
      <div className="pricing-grid" ref={cards}>
        {sessions.map((session) => (
          <article
            className="pricing-card"
            key={session.name}
            data-stagger-card=""
          >
            <div className="pricing-card-copy">
              <h3>
                {session.name}
                <span className="pricing-session"> сессия</span>
              </h3>
              <p>{session.description}</p>
            </div>
            <div className="pricing-card-footer">
              <p className="pricing-rate">
                <span className="pricing-amount">{session.price}</span>
                <span className="pricing-duration">/ Сессия 60 минут</span>
              </p>
              <BookingButton className="pricing-book" onClick={book}>
                <span className="control-label">Записаться</span>
              </BookingButton>
            </div>
          </article>
        ))}
        <div className="pricing-location" data-stagger-card="">
          <img
            src={`${import.meta.env.BASE_URL}images/price-ocean-577.webp`}
            srcSet={`${import.meta.env.BASE_URL}images/price-ocean-440.webp 440w, ${import.meta.env.BASE_URL}images/price-ocean-577.webp 577w`}
            sizes="(min-width: 1200px) 22.91667vw, (min-width: 768px) calc(100vw - 80px), 440px"
            width="577"
            height="1024"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <p>
            Мы можем встречаться в моем офисе или работать в онлайн-формате по
            видеосвязи из&nbsp;любого удобного для вас места.
          </p>
        </div>
      </div>
    </section>
  );
}

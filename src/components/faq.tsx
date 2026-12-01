import { useCallback, useRef, useState } from "react";
import { AnimatedHeading } from "./animated-heading";
import { useEntrance } from "./use-entrance";
import "./faq.css";

const questions = [
  ["Можно ли обратиться к семейному психологу одному?", "Да. Я работаю индивидуально, с парами и семьями. Вы можете обратиться ко мне даже в том случае, если ваши близкие пока не готовы участвовать в консультациях."],
  ["Что делать, если я не могу сформулировать свой запрос?", "Расскажите о том, что вас беспокоит. На первой встрече мы сможем подробнее разобраться в вашей ситуации и определить направление работы."],
  ["Сколько консультаций мне потребуется?", "Для решения отдельных задач может быть достаточно нескольких встреч. Работа с давними переживаниями и повторяющимися трудностями в отношениях может потребовать нескольких месяцев или более длительной терапии."],
  ["Обязательно ли записываться на длительную терапию?", "Нет. Вы можете начать с разовой консультации и после неё принять решение о дальнейшей работе."],
  ["Можно ли получить консультацию онлайн?", "Да. Помимо очного приёма в Пензе, я провожу консультации по видеосвязи."],
  ["Как записаться и оплатить консультацию?", "Напишите мне или позвоните. Мы согласуем время и формат встречи."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const portrait = useRef<HTMLElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const preparePortrait = useCallback(async () => {
    if (image.current) { image.current.loading = "eager"; await image.current.decode(); }
  }, []);
  const ready = useEntrance(portrait, preparePortrait);
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-copy">
          <AnimatedHeading id="faq-title" className="faq-title" lines={["Что важно", "знать перед", "консультацией"]} fontWeight={500} />
          <div className="faq-list">
            {questions.map(([question, answer], index) => {
              const expanded = open === index;
              return (
                <div className={`faq-item${expanded ? " is-open" : ""}`} key={question}>
                  <h3><button type="button" className="faq-question" id={`faq-question-${index}`} aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
                    <span>{question}</span><span className="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg></span>
                  </button></h3>
                  <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} inert={!expanded}>
                    <div className="faq-answer-inner"><p>{answer}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <figure ref={portrait} className={`faq-portrait${ready ? " is-ready" : ""}`}>
          <div className="faq-portrait-mask"><img ref={image} src={`${import.meta.env.BASE_URL}images/faq-1600.webp`} srcSet={`${import.meta.env.BASE_URL}images/faq-720.webp 720w, ${import.meta.env.BASE_URL}images/faq-1100.webp 1100w, ${import.meta.env.BASE_URL}images/faq-1600.webp 1600w`} sizes="(min-width: 1200px) 55vw, (min-width: 768px) 1003px, 120vw" width="1600" height="1986" alt="Психолог беседует с клиентом в кабинете" loading="lazy" decoding="async" /></div>
        </figure>
      </div>
    </section>
  );
}

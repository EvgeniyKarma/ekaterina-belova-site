import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { feelings } from "../content";
import { BookingButton } from "./ui";
import { useCardReveal } from "./use-card-reveal";
import "./feelings.css";

export function Feelings({ book }: { book: () => void }) {
  const cards = useCardReveal();
  const heading = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    let active = true;
    let entered = false;
    let fontReady = false;
    const reveal = () => {
      if (active && entered && fontReady) setRevealed(true);
    };
    document.fonts
      .load('500 64px "Cormorant Garamond"', "Возможно")
      .catch(() => {})
      .finally(() => {
        fontReady = true;
        reveal();
      });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          entered = true;
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (heading.current) observer.observe(heading.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);
  let letterIndex = 0;
  return (
    <section
      className="feelings"
      id="requests"
      aria-labelledby="feelings-title"
    >
      <header className={`feelings-heading${revealed ? " is-revealed" : ""}`}>
        <h2 ref={heading} id="feelings-title">
          <span className="sr-only">Возможно, вам знакомы эти чувства</span>
          {["Возможно, вам", "знакомы эти чувства"].map((line) => (
            <span className="feelings-title-part" aria-hidden="true" key={line}>
              {line.split(" ").map((word, wordIndex) => (
                <Fragment key={word}>
                  {wordIndex > 0 && " "}
                  <span className="feelings-title-word">
                    {Array.from(word).map((letter, index) => {
                      const order = letterIndex++;
                      return (
                        <span
                          className="feelings-title-letter"
                          style={{ "--letter-index": order } as CSSProperties}
                          key={index}
                        >
                          {letter}
                        </span>
                      );
                    })}
                  </span>
                </Fragment>
              ))}
            </span>
          ))}
        </h2>
        <p>Иногда бывает сложно объяснить, что именно не так</p>
      </header>
      <div className="feelings-grid" ref={cards}>
        <ul
          className="feelings-list"
          role="list"
          tabIndex={0}
          aria-label="Ситуации, с которыми можно обратиться. На узком экране список прокручивается горизонтально."
        >
          {feelings.map((feeling, index) => (
            <li
              data-stagger-card=""
              className={`feeling-card feeling-card-${index + 1}`}
              key={feeling.title.join(" ")}
            >
              <h3>
                {feeling.title.map((line, lineIndex) => (
                  <span key={line}>
                    {lineIndex > 0 && (
                      <>
                        <br />{" "}
                      </>
                    )}
                    {line}
                  </span>
                ))}
              </h3>
              <p>{feeling.description}</p>
            </li>
          ))}
        </ul>
        <div className="feelings-contact" data-stagger-card="">
          <p>
            С этими и другими проблемами – просто напишите мне, и мы обсудим,
            чем я могу вам&nbsp;помочь
          </p>
          <BookingButton className="feelings-contact-button" onClick={book}>
            <span className="control-label">Написать</span>
          </BookingButton>
        </div>
      </div>
    </section>
  );
}

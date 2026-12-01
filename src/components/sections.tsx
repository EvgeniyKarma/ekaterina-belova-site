import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BookingButton } from "./ui";

const lines = ["Когда становится", "тяжело решать всё", "самостоятельно"];

export function Hero({ book }: { book: () => void }) {
  const [ready, setReady] = useState(false);
  const portrait = useRef<HTMLImageElement>(null);
  useEffect(() => {
    let active = true;
    Promise.all([
      document.fonts.load('400 72px "Cormorant Garamond"', "Когда"),
      document.fonts.load('400 50px "Denistina"', "Екатерина Белова"),
      document.fonts.load('400 20px "Golos Text Variable"', "Помогаю"),
      portrait.current?.decode().catch(() => {}),
    ])
      .catch(() => {})
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);
  let index = 0;
  return (
    <section
      className={`hero${ready ? " is-ready" : ""}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <div className="hero-content">
          <p className="hero-signature" aria-hidden="true">
            Екатерина Белова
          </p>
          <div className="hero-text">
            <h1 id="hero-title" className="hero-title">
              <span className="sr-only">
                Когда становится тяжело решать всё самостоятельно
              </span>
              <span aria-hidden="true">
                {lines.map((line) => (
                  <span className="hero-title-line" key={line}>
                    {Array.from(line).map((letter, localIndex) => {
                      const letterIndex = index++;
                      return (
                        <span
                          className="hero-letter"
                          style={
                            { "--letter-index": letterIndex } as CSSProperties
                          }
                          key={localIndex}
                        >
                          {letter === " " ? "\u00a0" : letter}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            </h1>
            <p className="hero-description">
              Помогаю справляться с тревогой, разбираться в&nbsp;отношениях и
              находить опору в себе
            </p>
          </div>
          <BookingButton onClick={book}>
            <span className="control-label">Записаться на консультацию</span>
          </BookingButton>
        </div>
      </div>
      <figure className="hero-portrait">
        <img
          ref={portrait}
          src={`${import.meta.env.BASE_URL}images/hero-figma-1122.webp`}
          srcSet={`${import.meta.env.BASE_URL}images/hero-figma-480.webp 480w, ${import.meta.env.BASE_URL}images/hero-figma-960.webp 960w, ${import.meta.env.BASE_URL}images/hero-figma-1122.webp 1122w`}
          sizes="(min-width: 1200px) 50vw, 100vw"
          width="1122"
          height="1402"
          alt="Портрет Екатерины Беловой, вымышленного психолога"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
    </section>
  );
}

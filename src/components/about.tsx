import { AnimatedHeading } from "./animated-heading";
import { useCallback, useRef } from "react";
import { useEntrance } from "./use-entrance";
import "./about.css";

export function About() {
  const portrait = useRef<HTMLElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const preparePortrait = useCallback(async () => {
    if (image.current) {
      image.current.loading = "eager";
      await image.current.decode();
    }
  }, []);
  const portraitReady = useEntrance(portrait, preparePortrait);
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <AnimatedHeading
          id="about-title"
          className="about-title"
          lines={["Давайте", "знакомиться"]}
        />
        <div className="about-paragraphs">
          <p>
            В психологию я пришла через собственный опыт терапии. В непростой
            период жизни я обратилась{" "}
            <span className="about-mobile-nowrap">за помощью</span>{" "}
            <span className="about-desktop-nowrap">к специалисту</span>, и этот
            опыт во многом определил мой дальнейший профессиональный путь.
          </p>
          <p>
            Психология стала моим вторым высшим образованием. Сегодня я
            продолжаю профессиональное обучение{" "}
            <span className="about-desktop-nowrap">и применяю</span> полученные
            знания в работе с людьми, парами{" "}
            <span className="about-mobile-nowrap">и семьями.</span>
          </p>
        </div>
        <p className="about-signature">Екатерина Белова</p>
      </div>
      <figure
        ref={portrait}
        className={`about-portrait${portraitReady ? " is-ready" : ""}`}
      >
        <div className="about-portrait-mask">
          <img
            ref={image}
            src={`${import.meta.env.BASE_URL}images/about-figma-1358.webp`}
            srcSet={`${import.meta.env.BASE_URL}images/about-figma-720.webp 720w, ${import.meta.env.BASE_URL}images/about-figma-1358.webp 1358w, ${import.meta.env.BASE_URL}images/about-figma-1856.webp 1856w`}
            sizes="(min-width: 1200px) 70.72917vw, (min-width: 768px) 1358px, 120.45455vw"
            width="1856"
            height="2304"
            alt="Екатерина Белова в кабинете с блокнотом. Изображение вымышленного психолога"
            loading="lazy"
            decoding="async"
          />
        </div>
      </figure>
    </section>
  );
}

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import "../promo.css";

const oceanVideo = new URL("../../ocean.mp4", import.meta.url).href;
const titleWords = ["научиться", "понимать", "и\u00a0принимать", "себя"];

export function OceanPromo({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const Heading = headingLevel;

  useEffect(() => {
    let active = true;
    Promise.all([
      document.fonts.load('500 72px "Cormorant Garamond"', "НАУЧИТЬСЯ"),
      document.fonts.load('400 16px "Golos Text Variable"', "Я не верю"),
    ])
      .catch(() => {})
      .finally(() => {
        if (active) setFontsReady(true);
      });
    const reveal = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          reveal.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (heading.current) reveal.observe(heading.current);

    let visible = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (!visible || document.hidden || motion.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      syncPlayback();
    });
    if (section.current) visibility.observe(section.current);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      active = false;
      reveal.disconnect();
      visibility.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  let letterIndex = 0;
  return (
    <section
      ref={section}
      id="ocean"
      className={`ocean-promo${fontsReady && entered ? " is-ready" : ""}`}
      aria-labelledby="ocean-title"
    >
      <video
        ref={video}
        className="ocean-promo__video"
        src={oceanVideo}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="ocean-promo__content">
        <Heading ref={heading} className="ocean-promo__title" id="ocean-title">
          <span className="ocean-promo__sr-only">
            Научиться понимать и принимать себя
          </span>
          <span aria-hidden="true">
            {titleWords.map((word, wordIndex) => (
              <Fragment key={word}>
                {wordIndex > 0 && " "}
                <span className="ocean-promo__word">
                  {Array.from(word).map((letter, index) => {
                    const order = letterIndex++;
                    return (
                      <span
                        className="ocean-promo__letter"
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
        </Heading>
        <p className="ocean-promo__description">
          Я не верю, что существует единственно правильный способ жить, строить
          отношения или справляться с трудностями. Но&nbsp;верю, что многое
          может измениться, когда начинаешь лучше понимать свои чувства,
          привычные реакции и потребности.
        </p>
      </div>
    </section>
  );
}

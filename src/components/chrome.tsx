import { useEffect, useRef } from "react";
import { navigation } from "../content";
import { CloseIcon } from "./ui";

export function Header({
  menu,
  setMenu,
  book,
}: {
  menu: boolean;
  setMenu: (open: boolean) => void;
  book: () => void;
}) {
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    const resize = () => {
      if (window.matchMedia("(min-width: 1200px)").matches) setMenu(false);
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, [menu, setMenu]);
  return (
    <header
      className="header"
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          e.preventDefault();
          setMenu(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (
          menu &&
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget as Node)
        )
          setMenu(false);
      }}
    >
      <a
        className="brand"
        href="#main"
        aria-label="Екатерина Белова — в начало"
      >
        <span className="brand-name">Екатерина Белова</span>
        <span className="brand-description">частный психолог</span>
      </a>
      <nav className="desktop-nav" aria-label="Основная навигация">
        {navigation.map(([label, id]) => (
          <a className="nav-label" href={`#${id}`} key={id} onClick={id === "contacts" ? (event) => { event.preventDefault(); book(); } : undefined}>
            {label}
          </a>
        ))}
        <button className="header-book" onClick={book}>
          <span className="control-label">Записаться</span>
        </button>
      </nav>
      <button
        ref={toggle}
        className="menu-toggle"
        onClick={() => setMenu(!menu)}
        aria-label={menu ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={menu}
        aria-controls={menu ? "mobile-nav" : undefined}
      >
        {menu ? (
          <CloseIcon />
        ) : (
          <span className="menu-strokes" aria-hidden="true">
            <span />
            <span />
          </span>
        )}
      </button>
      {menu && (
        <nav
          className="mobile-nav"
          id="mobile-nav"
          ref={panel}
          aria-label="Мобильная навигация"
        >
          {navigation.map(([label, id]) => (
            <a className="nav-label" href={`#${id}`} key={id} onClick={(event) => { if (id === "contacts") { event.preventDefault(); book(); } else setMenu(false); }}>
              {label}
            </a>
          ))}
          <button className="header-book" onClick={book}>
            Записаться
          </button>
        </nav>
      )}
    </header>
  );
}

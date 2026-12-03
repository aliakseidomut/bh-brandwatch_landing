import React from "react";
import { useEffect, useRef, useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null),
    menuRef = useRef(null);
  useEffect(() => {
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const media = window.matchMedia("(max-width: 820px)");
    const close = () => setOpen(false);
    document.addEventListener("click", closeOutside);
    media.addEventListener("change", close);
    return () => {
      document.removeEventListener("click", closeOutside);
      media.removeEventListener("change", close);
    };
  }, []);
  return (
    <header
      className="site-header"
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          menuRef.current.focus();
        }
      }}
    >
      <div className="container header-inner">
        <a
          className="brand"
          href="#main"
          aria-label="BelHard — на главную"
        >
          <svg
            className="belhard-logo"
            width="112"
            height="40"
            viewBox="0 0 112 40"
            aria-hidden="true"
          >
            <use href="#belhard-logo" />
          </svg>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-controls="site-nav"
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((value) => !value)}
          ref={menuRef}
        >
          <svg className="icon menu-open" aria-hidden="true">
            <use href="#icon-menu"></use>
          </svg>

          <svg className="icon menu-close" aria-hidden="true">
            <use href="#icon-close"></use>
          </svg>
        </button>

        <nav
          className="site-nav"
          id="site-nav"
          aria-label="Навигация по IRISBRAND AI"
          onClick={(event) => {
            if (event.target.closest("a")) setOpen(false);
          }}
        >
          <a className="nav-link" href="#audience">
            {"Для кого"}
          </a>

          <a className="nav-link" href="#problem">
            {"Решение"}
          </a>

          <a className="nav-link" href="#sources">
            {"Источники"}
          </a>

          <a className="nav-link" href="#faq">
            {"Вопросы"}
          </a>

          <a className="button button-dark mobile-demo" href="#lead">
            {"Запросить демонстрацию"}
          </a>
        </nav>

        <a className="button button-dark header-cta" href="#lead">
          {"Запросить демонстрацию"}
        </a>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/home";
import { cn } from "@/lib/cn";

function readTheme(): "dark" | "light" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(readTheme);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn("site-header", scrolled && "site-header--scrolled")}
        data-qa="header"
      >
        <div className="site-header__inner">
          <Link href="#home" className="site-logo" aria-label="Inforisen home">
            Inforisen
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="site-nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a href="#signup" className="header-signup">
              <Image src="/design/lock.svg" alt="" width={16} height={16} />
              <span>Sign Up</span>
            </a>
            <button
              type="button"
              role="switch"
              aria-checked={theme === "light"}
              aria-label="Toggle light mode"
              className={cn("theme-toggle", theme === "light" && "theme-toggle--on")}
              onClick={() => {
                setTheme((t) => (t === "dark" ? "light" : "dark"));
              }}
            >
              <span className="theme-toggle__scene" aria-hidden="true" />
              <span className="theme-toggle__knob">
                <svg className="theme-toggle__sun" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" fill="#F5A623" />
                  <circle
                    cx="12"
                    cy="12"
                    r="8.2"
                    fill="none"
                    stroke="#F5A623"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeDasharray="1.5 3.05"
                  />
                </svg>
                <svg className="theme-toggle__moon" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true">
                  <path
                    d="M13.6 10.3A5.9 5.9 0 0 1 7.7 4.4 5.9 5.9 0 1 0 13.6 10.3Z"
                    fill="#3a3330"
                  />
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn("mobile-menu", open && "mobile-menu--open")}
        aria-hidden={!open}
      >
        <button type="button" className="mobile-menu__backdrop" aria-label="Close menu" onClick={closeMenu} />
        <div className="mobile-menu__panel">
          <div className="mobile-menu__top">
            <span className="site-logo">Inforisen</span>
            <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
              ×
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="mobile-menu__link" onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#signup" className="btn-primary mobile-menu__cta" onClick={closeMenu}>
            Sign Up
          </a>
        </div>
      </div>
    </>
  );
}

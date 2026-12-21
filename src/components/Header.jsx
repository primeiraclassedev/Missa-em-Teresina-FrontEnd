"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/missa-hoje/", label: "Missa Hoje" },
  { href: "/igrejas/", label: "Igrejas" },
  { href: "/celebracoes/", label: "Celebrações" },
  { href: "/noticias/", label: "Notícias" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    }

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMenu();
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header className="main-header" ref={headerRef}>
      <div className="container header-container">
        <div className="logo">
          <Link href="/" onClick={closeMenu} aria-label="Missa em Teresina — página inicial">
            <img
              src="/img/logo/missaemteresina.svg"
              width={543}
              height={210}
              alt="Logo Missa em Teresina"
              className="logo-image"
            />
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          className={`hamburger ${menuOpen ? "active" : ""}`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {menuOpen && (
          <button
            type="button"
            className="nav-backdrop"
            aria-label="Fechar menu"
            tabIndex={-1}
            onClick={closeMenu}
          />
        )}

        <nav
          id="menu-principal"
          className={`nav-menu ${menuOpen ? "active" : ""}`}
          aria-label="Navegação principal"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/missa-hoje/" onClick={closeMenu}>
            Encontrar Missa
          </Button>
        </nav>
      </div>
    </header>
  );
}

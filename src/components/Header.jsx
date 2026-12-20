"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="main-header" ref={headerRef}>
      <div className="container header-container">
        <div className="logo">
          <Link href="/" onClick={closeMenu}>
            <img
              src="/img/logo_missa_em_teresina.png"
              width={543}
              height={210}
              alt="Logo Missa em Teresina"
              className="logo-image"
            />
          </Link>
        </div>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          type="button"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <Link href="/celebracoes/?categoria=missa" onClick={closeMenu}>Missa Hoje</Link>
            </li>
            <li>
              <Link href="/igrejas/" onClick={closeMenu}>Igrejas</Link>
            </li>
            <li>
              <Link href="/celebracoes/" onClick={closeMenu}>Celebrações</Link>
            </li>
            <li>
              <Link href="/noticias/" onClick={closeMenu}>Notícias</Link>
            </li>
          </ul>
          <Link
            href="/missa-hoje/"
            className="btn btn-gold"
            onClick={closeMenu}
          >
            Encontrar Missa
          </Link>
        </nav>
      </div>
    </header>
  );
}
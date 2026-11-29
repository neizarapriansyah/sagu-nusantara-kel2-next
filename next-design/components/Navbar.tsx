"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

type NavbarProps = {
  siteName: string;
};

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang-sagu", label: "Tentang Sagu" },
  { id: "proses-pengolahan", label: "Proses Pengolahan" },
  { id: "kuliner-sagu", label: "Kuliner Sagu" },
  { id: "persebaran", label: "Persebaran" },
  { id: "quiz", label: "Quiz" },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar({ siteName }: NavbarProps) {
  const active = useActiveSection(NAV_IDS);

  return (
    <header className="site-header">
      <div className="navbar">
        <a href="#beranda" className="brand">
          <img src="/assets/images/logo-sagu.png" alt="Logo Sagu Nusantara" className="brand-logo" />
          <span className="brand-name">{siteName}</span>
        </a>

        <nav className="nav-menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${active === item.id ? " active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

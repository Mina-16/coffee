"use client";
import { useState } from "react";
import Image from "next/image";
import { NavLink } from "../types";

const navLinks: NavLink[] = [
  { href: "#home",         label: "Home" },
  { href: "#about",        label: "About" },
  { href: "#menu",         label: "Menu" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact",      label: "Contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
      <nav className="max-w-6xl mx-auto px-4 h-[70px] flex items-center justify-between">
        <a href="#home" className="flex-shrink-0">
          <Image src="/img/logo.png" alt="caffee" height={50} width={180} className="w-36 sm:w-44" />
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link: NavLink) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-700 font-medium px-3 lg:px-4 py-2 text-sm uppercase tracking-wide transition-colors duration-300 hover:text-[#c7a17a]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="bg-white border-t border-gray-100 px-4 pb-4">
          {navLinks.map((link: NavLink) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-gray-700 font-medium border-b border-gray-100 last:border-b-0 hover:text-[#c7a17a] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
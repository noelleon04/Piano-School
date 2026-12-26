"use client"
import styles from "./page.module.css";
import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Philosophy", href: "#how-it-works" },
  { label: "Courses", href: "#courses" },
  { label: "About Me", href: "#about" },
  { label: "Student Performance", href: "#student-performance" },
  { label: "FAQ", href: "#questions" },
  { label: "Locations", href: "#location" },
];

export default function MainNavBar() {
    const [activeLink, setActiveLink] = useState("Home");

    return (
    <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label="LC Academy home" onClick={() => setActiveLink("Home")}>
            <Image src="/Images/PenguinLogo.png" alt="LC Academy" width={210} height={140} />
          </a>

          <nav className={styles.navigation} aria-label="Primary navigation">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setActiveLink(label)}
                className={activeLink === label ? styles.activeNav : undefined}
                aria-current={activeLink === label ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <a className={styles.headerCta} href="#questions" onClick={() => setActiveLink("FAQ")}>
            View program status
          </a>
        </div>
      </header>
      );

}

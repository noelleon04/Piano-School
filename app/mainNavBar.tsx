"use client"
import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Philosophy", href: "/#how-it-works" },
  { label: "Courses", href: "/#courses" },
  { label: "About Me", href: "/#about" },
  { label: "Student Performance", href: "/#student-performance" },
  { label: "FAQ", href: "/#questions" },
  { label: "Locations", href: "/#location" },
];

export default function MainNavBar() {
    const [activeLink, setActiveLink] = useState("Home");
    const [clickHamburger,setHamburger] = useState<boolean>(false);

    return (
    <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="/#top" aria-label="LC Academy home" onClick={() => setActiveLink("Home")}>
            <Image src="/Images/PenguinLogo.png" alt="LC Academy" width={210} height={140} />
          </a>

          <nav className={`${styles.navigation} ${clickHamburger ? styles.hamburgerOn : styles.hamburgerOff}`} aria-label="Primary navigation">
   
              {navLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => {setActiveLink(label); setHamburger(false)}}
                  className={activeLink === label ? styles.activeNav : undefined}
                  aria-current={activeLink === label ? "location" : undefined}
                >
                  {label}
                </a>
              ))}
              <Link className={styles.mobileLogin} href="/admin/login" onClick={() => setHamburger(false)}>
                Admin login
              </Link>
          </nav>
          <button className = {styles.hamburger} onClick={()=>{clickHamburger ? setHamburger(false): setHamburger(true);}}>☰</button>
          <Link className={styles.headerCta} href="/admin/login">
            Admin login
          </Link>
        </div>
      </header>
      );

}

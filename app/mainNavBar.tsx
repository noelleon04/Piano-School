"use client"
import styles from "./page.module.css";
import { useState } from "react";

const navLinks = [
    {
        linkName: "Home",
        href: "#program"
    },
    {   
        linkName: "Philosophy",
        href: "#how-it-works"
    },

    {
        linkName: "Courses",
        href: "#about"
    },

    {
        linkName: "Locations",
        href: "#questions"
    }
]

export default function MainNavBar(){

    const [activeLink, setActiveLink] = useState("Home");
    return(          
    
    <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label="Daycare Enrichment Concept home">
            <img src="/images/PenguinLogo.png" alt= "LC Academy Logo" width={250}></img>
          </a>

          <nav className={styles.navigation} aria-label="Primary navigation">
            {navLinks.map((links)=>{
                return(
                    
                    <a className = {`${styles.linkContainer} ${activeLink === links.linkName ? styles.activeNav: ""}`} href ={links.href} onClick = {()=>{
                        const target = links.linkName
                        setActiveLink(target);
                    }}>{activeLink === links.linkName ? <img src= "/images/cat.png" width={30} className = {styles.cat}></img> : ""} {links.linkName}</a>
                );
            })}
          </nav>

          <a className={styles.headerCta} href="#questions">
            View program status
          </a>
        </div>
      </header>
      );

}
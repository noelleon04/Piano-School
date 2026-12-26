import Image from "next/image";
import { directionsUrl, vaughan } from "./locations";
import styles from "./page.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerColumns}>
          <div>
            <a href="#top" className={styles.footerLogo}>
              <Image src="/Images/PenguinLogo.png" width={192} height={128} alt="LC Academy" />
            </a>
            <p>Music &amp; Children’s Enrichment</p>
            <div className={styles.footerSocial}>
              <svg role="img" aria-label="Instagram" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <svg role="img" aria-label="TikTok" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2h3.5A5.5 5.5 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9v6.4A6.5 6.5 0 1 1 10 9v3.5a3 3 0 1 0 3 3Z" />
              </svg>
            </div>
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <a href="#programs">Our programs</a>
            <a href="#how-it-works">Teaching philosophy</a>
            <a href="#about">About the teacher</a>
            <a href="#questions">FAQs</a>
            <a href="#location">Our location</a>
          </nav>
          <div>
            <h2>Contact us</h2>
            <address>
              <strong>Leon Chang</strong>
              <p>Piano teacher</p>
              <a href="tel:+14165094042">416-509-4042</a>
              <a href="mailto:leons_chang@hotmail.com">leons_chang@hotmail.com</a>
            </address>
          </div>
          <div>
            <h2>Our location</h2>
            <address>
              <strong>{vaughan.name}</strong>
              <p>{vaughan.street}<br />{vaughan.city}</p>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                Get directions <span aria-hidden="true">→</span>
              </a>
            </address>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <small>© {new Date().getFullYear()} LC Academy. All rights reserved.</small>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

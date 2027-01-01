import Link from "next/link";
import MainNavBar from "../mainNavBar";
import siteStyles from "../page.module.css";
import styles from "./about.module.css";

export default function AboutMePage() {
  return (
    <div className={siteStyles.page}>
      <MainNavBar />
      <main className={styles.content}>

        <div>
          <Link className={styles.backLink} href="/">← Back to main page </Link>

          <h1>About me</h1>
          <p>
            Hi, I&apos;m Leon. I&apos;ve been teaching piano at Learning Jungle&apos;s
            Cooksville location for over 10 years. Now, through a partnership
            with Learning Jungle at their Vaughan location, I have the
            opportunity to build a school under my own brand.
          </p>
          <p>
            I am very approachable, and love to work with kids, and adults of all ages. My teaching philosophy centres on building strong foundations, 
            developing good practice habits, and encouraging consistency. 
            I believe lasting progress comes from enjoying the learning process rather than simply chasing achievements.
          </p>
          <p>
            I love getting to know each of my students, giving them my full attention and building a genuine connection that goes beyond the lessons.
          </p>
          <p>
            I believe the best teachers are lifelong learners. I&apos;m currently studying computer science at Seneca College while 
            working towards my ARCT in piano. So, let&apos;s learn and grow together!
          </p>
        </div>
        <div className={styles.portrait} aria-hidden="true">Portrait placeholder</div>
      </main>
      <div className={styles.contact}>
        <p>If you have any questions, please feel free to contact me at:</p>
        <address>
          <span>Telephone: <a href="tel:+14165094042">416-509-4042</a></span>
          <span>Email: <a href="mailto:leons_chang@hotmail.com">leons_chang@hotmail.com</a></span>
        </address>
      </div>
    </div>
  );
}

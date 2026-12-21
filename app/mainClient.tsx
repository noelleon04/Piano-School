import styles from "./page.module.css";
import PianoExplorer from "./Components/PianoExplorer/PianoExplorer";
import MainNavBar from "./mainNavBar";
import HeroSection from "./hero";
import MainCourses from "./mainCourse";
import { CourseProp } from "./Components/CourseBooks/CourseBook.types";
import { Main } from "next/document";





export default function Home({Courses, Offerings}:CourseProp) {
  return (
    <div className={styles.page} id="top">

      <MainNavBar></MainNavBar>

      <main id="main-content">
        <HeroSection></HeroSection>
        <section className={styles.programSection} aria-labelledby="program-heading">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>Our teaching philosophy</p>
            <h2 id="program-heading">We help students discover the joy of music through play.</h2>
          </div>
          <PianoExplorer />
        </section>

        <MainCourses Courses = {Courses} Offerings = {Offerings}></MainCourses>

        <section className={styles.aboutSection} id="about" aria-labelledby="about-heading">
          <div className={styles.aboutNote} aria-hidden="true">
            <span>10</span>
            <small>years teaching piano</small>
          </div>
          <div className={styles.aboutCopy}>
            <p className={styles.sectionLabel}>About the concept</p>
            <h2 id="about-heading">Piano teaching experience, shaped for a new setting.</h2>
            <p>
              The concept is being developed by a piano teacher with 10 years of teaching
              experience. The next step is to translate that experience into a clear,
              thoughtfully designed program concept for the daycare environment.
            </p>
          </div>
        </section>

        <section className={styles.questionsSection} id="questions" aria-labelledby="questions-heading">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>Questions</p>
            <h2 id="questions-heading">What is confirmed so far?</h2>
          </div>
          <div className={styles.faqGrid}>
            <article>
              <h3>Is registration open?</h3>
              <p>No registration information is available yet. This page presents an early concept.</p>
            </article>
            <article>
              <h3>What ages and schedule?</h3>
              <p>Age groups, class times, and the final format still need to be confirmed.</p>
            </article>
            <article>
              <h3>How much will it cost?</h3>
              <p>No confirmed pricing is available. Any future rate would need to be shared before registration.</p>
            </article>
          </div>
        </section>

        <section className={styles.interestSection} id="interest" aria-labelledby="interest-heading">
          <div>
            <p className={styles.sectionLabel}>Program status</p>
            <h2 id="interest-heading">This piano enrichment concept is still in development.</h2>
          </div>
          <p>
            A contact method may be added after the program details and privacy process are
            confirmed. For now, this page is an honest preview of the idea in development.
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#top" aria-label="Back to the top">
          <span>
            Daycare enrichment
            <strong>concept</strong>
          </span>
        </a>
        <p>Proposed piano enrichment program · Details in development</p>
      </footer>
    </div>
  );
}

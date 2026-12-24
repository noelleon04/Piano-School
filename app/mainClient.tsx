import styles from "./page.module.css";
import PianoExplorer from "./Components/PianoExplorer/PianoExplorer";
import MainNavBar from "./mainNavBar";
import HeroSection from "./hero";
import MainCourses from "./mainCourse";
import StudentShowcasse from "./youtube";
import { CourseProp } from "./Components/CourseBooks/CourseBook.types";
import Image from "next/image";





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
            <p className={styles.sectionLabel}>About the teacher</p>
            <h2 id="about-heading">Hi, I’m Leon Chang.</h2>
            <p>
              I’ve been teaching piano for 10 years, and I love learning new things myself.
              My favourite part of teaching kids is seeing their faces light up when they
              play a tune they recognize for the first time.
            </p>
          </div>
        </section>

        <StudentShowcasse></StudentShowcasse>

        <section className={styles.questionsSection} id="questions" aria-labelledby="questions-heading">
          <div className={styles.sectionHeading}>
            <Image className={styles.questionsFox} src="/Images/fox.webp" width={400} height={385} alt="" />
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
            <p className={styles.sectionLabel}>For parents</p>
            <h2 id="interest-heading">Ask about our free Music Adventure trial</h2>
            <p className={styles.trialIntro}>
              Curious about piano for your child? Find out what happens during the trial and when they can join.
            </p>
            <details className={styles.trialInquiry}>
              <summary className={styles.primaryCta}>
                Ask about the trial <span aria-hidden="true">→</span>
              </summary>
              <p>Copy this message to use when contacting LC Academy.</p>
              <blockquote>
                Hi LC Academy! I’m interested in the free Music Adventure trial for my child.
                What activities are included, and when could we join?
              </blockquote>
            </details>
          </div>
          <Image
            className={styles.trialPenguin}
            src="/images/trial-penguin.webp"
            width={540}
            height={563}
            alt=""
          />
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

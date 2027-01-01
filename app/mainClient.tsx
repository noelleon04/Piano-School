import styles from "./page.module.css";
import PianoExplorer from "./Components/PianoExplorer/PianoExplorer";
import MainNavBar from "./mainNavBar";
import HeroSection from "./hero";
import MainCourses from "./mainCourse";
import StudentShowcasse from "./youtube";
import Questions from "./questions";
import Locations from "./locations";
import Footer from "./footer";
import { CourseProp } from "./Components/CourseBooks/CourseBook.types";
import Image from "next/image";
import Link from "next/link";





export default function Home({Courses, Offerings}:CourseProp) {
  return (
    <div className={styles.page} id="top">

      <MainNavBar></MainNavBar>

      <main id="main-content">
        <HeroSection></HeroSection>
        <section className={styles.programOptions} id="programs" aria-label="Our programs">
          <div className={styles.programOption}>
            <p className={styles.programTiming}>Ages 1-4 · During daycare hours</p>
            <h2>Music Adventure</h2>
            <p>Little ones explore music through rhythm and movement, from clapping a beat to swaying along with a melody.</p>
            <Image src="/Images/owl.webp" width={400} height={438} alt="" />
          </div>
          <div className={styles.programOption}>
            <p className={styles.programTiming}>Saturdays &amp; Sundays</p>
            <h2>Weekend Programs</h2>
            <p>Children can learn to play the piano or explore math, English and French in our weekend enrichment classes.</p>
            <Image src="/Images/fox.webp" width={400} height={385} alt="" />
          </div>
        </section>

        <section className={styles.programSection} id="how-it-works" aria-labelledby="program-heading">
          <div className={`${styles.sectionHeading} ${styles.philosophyHeading}`}>
            <p className={styles.sectionLabel}>Our teaching philosophy</p>
            <h2 id="program-heading">We help students discover the joy of music through play.</h2>
            <Link href="/philosophy" className={styles.primaryCta}>
              Explore our philosophy <span aria-hidden="true">→</span>
            </Link>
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
            <h2 id="about-heading">Hi, I&apos;m Leon Chang.</h2>
            <p>
              I&apos;ve been teaching piano for 10 years, and I love learning new things myself.
              My favourite part of teaching kids is seeing their faces light up when they
              play a tune they recognize for the first time.
            </p>
            <Link href="/about-me" className={styles.primaryCta}>
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <StudentShowcasse></StudentShowcasse>

        <Questions></Questions>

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
                Hi LC Academy! I&apos;m interested in the free Music Adventure trial for my child.
                What activities are included, and when could we join?
              </blockquote>
            </details>
          </div>
          <Image
            className={styles.trialPenguin}
            src="/Images/trial-penguin.webp"
            width={540}
            height={563}
            alt=""
          />
        </section>
        <Locations />
      </main>

      <Footer />
    </div>
  );
}

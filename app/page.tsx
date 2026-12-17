import styles from "./page.module.css";
import PianoExplorer from "./Components/PianoExplorer/PianoExplorer";
import MainNavBar from "./mainNavBar";


const processSteps = [
  {
    title: "Shape the concept",
    description:
      "Explore suitable ages, the learning environment, and the goals a daycare may want the program to support.",
  },
  {
    title: "Plan together",
    description:
      "Consider a practical format around space, scheduling, group size, equipment, and staffing.",
  },
  {
    title: "Confirm the details",
    description:
      "Confirm what information and approvals would be needed before any program could be offered to families.",
  },
];


export default function Home() {
  return (
    <div className={styles.page} id="top">

      <MainNavBar></MainNavBar>

      <main id="main-content">
        <section className={styles.hero} id="program" aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>A playful first step into music.</p>
            <h1 id="hero-title">Piano enrichment at daycare.</h1>
            <p className={styles.heroIntro}>
              A proposed piano enrichment experience designed for the daycare setting.
              Program details are still being developed.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href="#interest">
                View program status
                <span aria-hidden="true">→</span>
              </a>
              <a className={styles.textLink} href="#how-it-works">
                See how it works
              </a>
            </div>
          </div>

          <div className={styles.artworkFrame}>
            <img src="/images/girlPiano.jpg" className ={styles.artwork}></img>
          </div>
        </section>

        <section className={styles.programSection} aria-labelledby="program-heading">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionLabel}>The program concept</p>
            <h2 id="program-heading">Music, creativity, and a thoughtful daycare fit.</h2>
          </div>
          <PianoExplorer />
        </section>

        <section className={styles.processSection} id="how-it-works" aria-labelledby="process-heading">
          <div className={styles.processIntro}>
            <p className={styles.sectionLabel}>How it works</p>
            <h2 id="process-heading">Questions to resolve before a program is offered.</h2>
            <p>
              This first version is a proposal, not a published class schedule. These are
              suggested planning steps, and no registration process is currently confirmed.
            </p>
          </div>
          <ol className={styles.processList}>
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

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

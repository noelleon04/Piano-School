import Image from "next/image";
import Link from "next/link";
import MainNavBar from "../mainNavBar";
import siteStyles from "../page.module.css";
import styles from "./philosophy.module.css";

export default function PhilosophyPage() {
  return (
    <div className={siteStyles.page}>
      <MainNavBar />

      <main className={styles.content}>
        <div>
          <Link className={styles.backLink} href="/">← Back to main page</Link>

          <h1>Our philosophy</h1>
          <p>
            We believe a strong musical foundation gives you the freedom to
            play the music you love. Whether you’re choosing lessons for your
            child, learning piano for the first time as an adult or returning
            after years away, we tailor each course to the learner’s
            experience, goals and interests.
          </p>
          <p>
            We teach the fundamentals step by step, at each student’s pace.
            Students learn to listen closely, keep a steady beat and read
            music. At the piano, we work on relaxed hand movements before
            bringing both hands together.
          </p>
          <p>
            To keep practice interesting at every age, we make time for
            play, inviting students to invent their own endings to familiar tunes.
            A child might explore rhythm through movement, then play a
            familiar tune by ear. If you’re learning as an adult, you might
            start with a melody you’ve always wanted to play and gradually
            add chords with your left hand. At any age, hearing a favourite
            piece come together makes practice rewarding.
          </p>
        </div>
        <Image src="/Images/owl.webp" width={400} height={438} alt="" />
      </main>
    </div>
  );
}

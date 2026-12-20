"use client";

import { useId, useState } from "react";
import styles from "./PianoExplorer.module.css";

const blackKeys = ["fSharp", "gSharp", "aSharp"] as const;

const pianoContent = {
  F: {
    title: "Joy of Learning",
    description:
      "To inspire a lifelong love of learning through playful experiences that spark curiosity, encourage creativity and make every discovery exciting.",
    tagline: "Wonder. Explore. Create.",
  },
  G: {
    title: "Learn Through Play",
    description:
      "To make learning a joyful adventure where children actively participate, explore new ideas and develop meaningful skills through play.",
    tagline: "Play. Discover. Grow.",
  },
  A: {
    title: "Confidence Through Discovery",
    description:
      "To create a warm and engaging environment where children feel confident trying new things, expressing themselves and celebrating every little achievement.",
    tagline: "Try. Shine. Celebrate.",
  },
  B: {
    title: "Making Learning Meaningful",
    description:
      "To bring fun and education together through interactive experiences that nurture curiosity, build confidence and help every child grow at their own pace.",
    tagline: "Listen. Connect. Express.",
  },
} as const;

type PianoNote = keyof typeof pianoContent;

const notes = Object.keys(pianoContent) as PianoNote[];

export default function PianoExplorer() {
  const detailId = useId();
  const [selectedKey, setSelectedKey] = useState<PianoNote>("F");
  const selectedContent = pianoContent[selectedKey];

  return (
    <section
      aria-label="Interactive program explorer"
      className={styles.pianoKeys}>
      <div className={styles.pianoStage}>
        <div className={styles.pianoContainer}>
          <p className={styles.pianoHeader}>
            Click the piano keys to learn more
          </p>

          <div
            aria-label="Program information keys"
            className={styles.keyField}
            role="group"
          >
            {notes.map((note) => {
              const content = pianoContent[note];
              const isSelected = selectedKey === note;

              return (
                <button
                  aria-controls={detailId}
                  aria-label={`Show ${content.title}`}
                  aria-pressed={isSelected}
                  className={`${styles.keys} ${isSelected ? styles.changeKey : ""}`}
                  key={note}
                  onClick={() =>setSelectedKey(note)}
                  type="button"
                  value={note}
                >
                  <span className={styles.keyLabel}>{note}</span>
                </button>
              );
            })}

            {blackKeys.map((blackKey) => (
              <span
                aria-hidden="true"
                className={`${styles.blackKeys} ${styles[blackKey]}`}
                key={blackKey}
              />
            ))}
          </div>
        </div>

        <p className={styles.pianoCaption}>Interactive program explorer</p>
      </div>

      <article
        aria-atomic="true"
        aria-live="polite"
        className={styles.detailPanel}
        id={detailId}
      >
        <div className={styles.detailMeta}>
          <span className={styles.detailNote}>
            {selectedKey}
          </span>
          <span className={styles.detailKicker}>Selected key</span>
        </div>

        <h3>{selectedContent.title}</h3>
        <p className={styles.detailCopy}>{selectedContent.description}</p>
        <p className={styles.detailStatus}>
          {selectedContent.tagline}
        </p>
      </article>
    </section>
  );
}

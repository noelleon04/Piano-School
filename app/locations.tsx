import styles from "./page.module.css";

export const vaughan = {
  name: "Learning Jungle Vaughan South",
  street: "8383 Weston Road, Unit 113",
  city: "Woodbridge, ON L4L 0K7",
};

const destination = [vaughan.name, vaughan.street, vaughan.city].join(", ");
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

export default function Locations() {
  return (
    <section
      className={styles.locationSection}
      id="location"
      aria-labelledby="location-heading"
    >
      <div className={styles.locationCopy}>
        <p className={styles.sectionLabel}>Our location</p>
        <h2 id="location-heading">Join us in Vaughan.</h2>
        <p>
          We’ve partnered with <strong>{vaughan.name}</strong> to
          offer weekend piano lessons for all ages and enrichment classes in
          math, English and French for children.
        </p>
        <p>
          During daycare hours, children ages 1–4 can explore music and movement
          through <strong>Music Adventure</strong>.
        </p>
      </div>

      <div className={styles.locationCard}>
        <div className={styles.locationIcon}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
        <h3>{vaughan.name}</h3>
        <address>
          {vaughan.street}
          <br />
          {vaughan.city}
        </address>
        <a
          className={styles.primaryCta}
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

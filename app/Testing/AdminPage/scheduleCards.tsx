import type { scheduleCardProp } from "./admin.types";
import styles from "./scheduleCards.module.css";

export default function ScheduleCards({
  courseName,
  dayOfWeek,
  scheduleTime,
  studentName,
  contactFirstName,
  contactLastName,
  email,
  phone,
}: scheduleCardProp) {
  const parentName = `${contactFirstName} ${contactLastName}`.trim();

  return (
    <article className={styles.card}>
      <div className={styles.timePanel}>
        <p className={styles.label}>Lesson time</p>
        <p className={styles.time}>{scheduleTime || "Time not provided"}</p>
      </div>
      <div className={styles.student}>
        <p className={styles.label}>Student</p>
        <h2 className={styles.name}>{studentName || "Name not provided"}</h2>
        <p className={styles.course}>{courseName}</p>
      </div>
      <div className={styles.contact}>
        <div>
          <p className={styles.label}>Parent / guardian</p>
          <p className={styles.parentName}>{parentName || "Name not provided"}</p>
        </div>
        <dl className={styles.contactDetails}>
          <div>
            <dt className={styles.label}>Email</dt>
            <dd>{email ? <a href={`mailto:${email}`}>{email}</a> : "Not provided"}</dd>
          </div>
          <div>
            <dt className={styles.label}>Phone</dt>
            <dd>{phone ? <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a> : "Not provided"}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
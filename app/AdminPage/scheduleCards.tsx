import type { scheduleCardProp } from "./admin.types";
import styles from "./scheduleCards.module.css";
import { useRouter } from "next/navigation";

export default function ScheduleCards({
  courseName,
  registrationId,
  scheduleTime,
  studentName,
  contactFirstName,
  contactLastName,
  email,
  phone,
}: scheduleCardProp) {
  const parentName = `${contactFirstName} ${contactLastName}`.trim();
  const router = useRouter();
  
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
      <button type="button" className={styles.endLessonButton} onClick = {async ()=>{
        try{
          const response = await fetch("/api/registration", {
            method:"PATCH", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
              { registrationId,
                action:"finish"}
            )
          })
          const data = await response.json()
          if(!response.ok){
            alert(data.message)
          }else{
              router.refresh()
          }
        }
        catch(error){
          alert(error);
        }
      }}
      >End Weekly Session</button>
    </article>
  );
}

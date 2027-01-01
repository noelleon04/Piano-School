import type { openBookProp } from "./CourseBook.types";
import styles from "./CourseBook.module.css";
import { Inter } from "next/font/google";
import { daysOfWeek } from "./CourseBook.types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useRef } from "react";


const bookFont = Inter({
  subsets: ["latin"],
  weight: "variable",
});

function formatTime(time:string) : string{
  const [hours,minutes] = time.split(":");
  const hour = Number(hours);

  const period = hour >= 12? "PM" : "AM";
  let displayHour = hour %12;

  if(displayHour=== 0) {
    displayHour = 12;
  }

  return `${displayHour}:${minutes} ${period}`;
}


export default function OpenBook({
  courseId,
  courseDetails,
  isOpen,
  OfferingArray,
  onclick,
}: openBookProp) {
  const router = useRouter();
  const [daySelected, setDay] = useState<daysOfWeek>("Select a day")
  const bookRef = useRef<HTMLDivElement>(null);

  const matchingOffering = OfferingArray.filter((offering)=>{
    return offering.courseId === courseId;
  })

  const dayOptions = matchingOffering.length >0 ? [...new Set(matchingOffering.map((offer)=> offer.dayOfWeek))] : ["Unavailable"]
  const [offeringSelected,setOffering] = useState<number |null>(null)
  
  return (
    <div
      className={styles.openBookContainer}
      style={{
        zIndex: isOpen ? 99 : -1,
        visibility: isOpen ? "visible" : "hidden",
      }}
    >
      <div className={`${styles.openBook} ${bookFont.className}`} ref={bookRef}>
        <div className = {styles.leftPage}>
          <p className = {styles.bookDescription}>{courseDetails.format}</p>
          <h2 className = {styles.bookTitle}>{courseDetails.courseTitle}</h2>
          <p className = {styles.introParagraph}>{courseDetails.details}</p>
          <div className={styles.line}></div>
          <div>
            <h2 className={styles.schedule}>Teaching Approach</h2>
            <p className={styles.introParagraph}>{courseDetails.teachingApproach}</p>
          </div>
          <div>
            <h2 className={styles.schedule}>Pricing</h2>
            <p className={styles.introParagraph}>{courseDetails.pricing}</p>
          </div>
          <div>
            <h2 className={styles.schedule}>Equipment Requirements</h2>
            <p className={styles.introParagraph}>{courseDetails.equipment}</p>
          </div>
        </div>
        <div className = {styles.rightPage}>
          <h2 className = {styles.bookTitle}>What to Expect</h2>
          <p>{courseDetails.description}</p>
          <p className = {styles.schedule}>Available times</p>
          <select 
            value = {daySelected}
          onChange = {(event) => {
              const day = event.target.value as daysOfWeek;
              console.log(day);
              setOffering(null);
              setDay (day)
            }}>
              <option>Select a day</option>
              {dayOptions.map((day)=>{
                return (
                  <option key={day}>{day}</option>
                )
              })}
          </select>
          <div className = {styles.offeringContainer}>

            {OfferingArray.map((offering)=>{
              if(offering.dayOfWeek == daySelected && offering.courseId == courseId){
                return(
                  <label key = {offering.offeringId}>
                    <input 
                      type="radio" 
                      name="lessonTime"
                      value = {offering.offeringId}
                      checked ={ offeringSelected == offering.offeringId}
                      onChange = {()=>{setOffering(offering.offeringId)}}/>
                      <span>{formatTime(offering.startTime)}</span>            
                  </label>
                )
              }
          })}
          </div>
          <div className = {styles.bookNow}>
            <button 
              className = {styles.signupButton }
              onClick = {
                  ()=>{ if (offeringSelected ===null){
                    window.alert("Please select a class time") 
                  }
                  else{
                    router.push(`/signup?courseId=${encodeURIComponent(courseId)}&offeringId=${encodeURIComponent(offeringSelected)}`);
                  }
                }}
                >Book Now</button></div>
          <div className= {styles.contact}>
            <p>
              Can’t find a time that works for you?
              Please contact our Program Director, Leon Chang, for additional scheduling options.
            </p>
            <p>
              📞 416-509-4042 ✉️ leons_chang@hotmail.com
            </p>
          </div>
          <div className={styles.image}>
            <img className ={daySelected != "Select a day" ? styles.imageHidden : ""} src= {courseDetails.image} alt= {courseDetails.alt} />
          </div>
        </div>
        <button
          type="button"
          className={styles.backButton}
          onClick = { ()=> {onclick(); setDay("Select a day"); setOffering(null); bookRef.current?.scrollTo({top:0});} }
          aria-label="Close course details"
        >
          X
        </button>
      </div>
    </div>
  );
}

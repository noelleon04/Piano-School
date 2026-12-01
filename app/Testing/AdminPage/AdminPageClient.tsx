"use client"

import styles from "./AdminPage.module.css"
import AdminCards from "./AdminCards"
import AdminBar from "./navbar"

import { allAdminProps } from "./admin.types"
import ScheduleCards from "./scheduleCards"

export default function AdminPage( {registrationCards , scheduleCards}: allAdminProps ) {
    return(
    <div>
        <AdminBar></AdminBar>
        <div className = {styles.registrationSection}>
            <h1>Registrations to review</h1>
            <div className = {styles.cardDiv}>
                {registrationCards.map((cards)=>{
                    return(
                        <AdminCards     
                            courseName = {cards.courseName}
                            subject = {cards.subject}
                            registrationDate = {cards.registrationDate}
                            studentName = {cards.studentName}
                            contactFirstName = {cards.contactFirstName}
                            contactLastName = {cards.contactLastName}
                            email = {cards.email}
                            phone = {cards.phone}></AdminCards>  
                        )
                    })}
            </div>
        </div>
        <div className = {styles.confirmedSection}>
            <h1>Class Schedule </h1>
            <div className = {styles.daysOfWeekBtn}>
                <button>Tuesday</button>
                <button>Sunday</button>
                <button>Saturday</button>
            </div>
            <div className = {styles.dayMenu}>
                <button className ={styles.arrowButtons}>{"<"}</button>
                <h1>Tuesday</h1>
                <button className = {styles.arrowButtons}>{">"}</button>
            </div>
            <div className = {styles.scheduleCardDiv}>
                {
                    [...scheduleCards]
                        .sort((a,b)=>{
                            return a.scheduleTime.localeCompare(b.scheduleTime)})
                        .map((schedule) =>{
                            return(
                            <ScheduleCards
                                courseName = {schedule.courseName}
                                dayOfWeek = {schedule.dayOfWeek}
                                scheduleTime = {schedule.scheduleTime}
                                studentName = {schedule.studentName}
                                contactFirstName = {schedule.contactFirstName}
                                contactLastName = {schedule.contactLastName}
                                email = {schedule.email}
                                phone = {schedule.phone}
                            ></ScheduleCards>
                        )
                })}
            </div>
        </div>
       

    </div>
    )
}


"use client"

import styles from "./AdminPage.module.css"
import AdminCards from "./AdminCards"
import AdminBar from "./navbar"
import { allAdminProps, uniqueDays } from "./admin.types"
import ScheduleCards from "./scheduleCards"
import { useState } from "react"
import AdminFooter from "./AdminFooter"


const dayOrder = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

export default function AdminPage( {registrationCards , scheduleCards, userName}: allAdminProps ) {

    const uniqueDays = [...new Set(scheduleCards.map((schedule)=>{
        return schedule.dayOfWeek
    }))].sort((a,b)=> dayOrder.indexOf(a) - dayOrder.indexOf(b)) 
    
    const startingDay = uniqueDays.length == 0  ? "No Confirmed Classes :(" : uniqueDays[0];

    const [selectedDay, setDay] = useState<uniqueDays>(startingDay as uniqueDays)

    const daySelected = uniqueDays.includes(selectedDay)
    ? selectedDay
    : startingDay;

    function  nextDay (){
        const currentIndex = uniqueDays.indexOf(daySelected);
        const nextIndex = ( currentIndex + 1) % uniqueDays.length;

        if(uniqueDays.length == 0 ) return;

        setDay(uniqueDays[nextIndex] as uniqueDays);
    }
    // we use the indexOf () it finds the index matching the value in the array of dayOrder and compare the 2

      function  prevDay (){
        const currentIndex = uniqueDays.indexOf(daySelected);
        const prevDay = (currentIndex - 1 + uniqueDays.length) % uniqueDays.length;
        if(uniqueDays.length == 0 ) return;

        setDay(uniqueDays[prevDay] as uniqueDays);
    }



    return(
    <div>
        <AdminBar userName = {userName}></AdminBar>
        <div className = {styles.registrationSection}>
            <h1>Registrations to review</h1>
            <div className = {styles.cardDiv}>
                {registrationCards.map((cards)=>{
                    return(
                        <AdminCards
                            key = {cards.registrationId}
                            registrationId = {cards.registrationId}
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
                {uniqueDays.map((day)=>{
                    return(
                        <button key = {day} value = {day}
                                onClick = {(event)=>{
                                    const uniqueDay = event.currentTarget.value as uniqueDays
                                    setDay(uniqueDay)
                                }}>
                            {day}</button>
                    )
                })}
            </div>
            <div className = {styles.dayMenu}>
                <button className ={styles.arrowButtons} onClick = {prevDay}>{"<"}</button>
                <h1>{daySelected}</h1>
                <button className = {styles.arrowButtons} onClick = {nextDay}>{">"}</button>
            </div>
            <div key={daySelected} className = {styles.scheduleCardDiv}>
                {
                    [...scheduleCards] // we are copying the array because we react expects the array to not be manipulated. 
                        .sort((a,b)=>{ // we are then using sort and map together with this newly copied array.
                            return a.scheduleTime.localeCompare(b.scheduleTime)})
                        .map((schedule) =>{
                            if(schedule.dayOfWeek == daySelected){
                                  return(
                                    <ScheduleCards
                                        key = {schedule.registrationId}
                                        registrationId = {schedule.registrationId}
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
                        }   
                })}
            </div>
        </div>
        <AdminFooter userName={userName} />

    </div>
    )
}


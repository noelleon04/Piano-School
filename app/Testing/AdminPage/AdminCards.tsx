"use client"

import styles from "./AdminPage.module.css"
import { AdminCardProp } from "./admin.types"
import { useRouter } from "next/navigation";


export default function adminCards(    {
    registrationId,
    courseName,
    registrationDate,
    studentName,
    contactFirstName,
    contactLastName,
    email,
    phone} : AdminCardProp){
        const router = useRouter();
        return(
            <div className = {styles.cardContainer}>
                <div className = {styles.studentInfo}>
                    <div className ={styles.studentDiv}>
                        <p className = {styles.studentTitle}>STUDENT</p>
                        <h2 className = {styles.adminCardTitle} >{studentName}</h2>
                        <p className ={styles.courseName}>{courseName}</p>
                    </div>
                    <div className = {styles.buttonDiv}>
                        <button className = {styles.confirmBtn} onClick={ async()=> {
                            try{                                
                                const response = await fetch("/api/registration", {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                        registrationId,
                                        action: "confirm"
                                    })
                                });
                                const data = await response.json()
                                if(!response.ok){
                                    alert(data.message);
                                }else{
                                    router.refresh()
                                }
                            }
                            catch(error){
                                console.log(error);
                                alert(error);

                            }
                        }}>Confirm</button>
                        <button className = {styles.rejectBtn} onClick={async ()=>{
                            try{
                                const response = await fetch("/api/registration", {
                                    method:"PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                        registrationId,
                                        action:"cancel"
                                    })
                                });

                                const data = await response.json()
                                if(!response.ok){
                                    alert(data.message);
                                }else{
                                    router.refresh()
                                }
                            }
                            catch(error){
                                console.log(error);
                                alert(error);
                            }
                        }}>Cancel</button>
                    </div>
                </div>
                <div className = {styles.requestedClass}>
                    <p className={styles.subtitle}>Requested Class</p>
                    <p>{registrationDate}</p>
                </div>
                <div className = {styles.contactInfo}>
                    <p className={styles.subtitle}> Parent/Gaurdian Contact</p>
                    <div className = {styles.nameDiv}>
                        <p>{contactFirstName}</p>
                        <p>{contactLastName}</p>
                    </div>
                    <p>{email}</p>
                    <p>{phone}</p>
                </div>
            </div>
        )
}
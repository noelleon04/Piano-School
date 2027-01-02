import "server-only"
import { PoolClient } from "pg";
import { database } from "./connection"
import { registrationResult, scheduleResult,scheduleCardProp } from "@/app/AdminPage/admin.types";
import { AdminCardProp } from "@/app/AdminPage/admin.types";



export async function addRegistration(client: PoolClient, studentId :number, offeringId:number, uniqueId: string ){
    const result = await client.query(  `
        INSERT INTO registration (student_id, offering_Id, status , submission_id )
        VALUES($1, $2, $3 , $4)
        RETURNING registration_id`,[studentId, offeringId, "pending", uniqueId]
    );

    return result.rows[0].registration_id;
}

export async function getRegistration(): Promise<AdminCardProp[]> {
    const results =  await database.query<registrationResult>(
         `SELECT r.registration_id, s.student_first_name, s.student_last_name, c.course_title, c.subject, t.day_of_week, t.start_time, parent_first_name, parent_last_name, email, telephone
         FROM registration as r
            JOIN offering as o 
	            ON r.offering_id = o.offering_id
            JOIN timeslot as t
	            ON o.timeslot_id = t.timeslot_id
            JOIN student as s
	            ON r.student_id = s.student_id
            JOIN courses as c
	            ON c.id = o.course_id
            JOIN customer as p
	            ON p.customer_id = s.customer_id
        WHERE r.status = 'pending'; `);

    const content = results.rows;

    const transformedCourses = content.map((registerInfo)=>{
        return{
              registrationId: registerInfo.registration_id,
              courseName: registerInfo.course_title,
              subject: registerInfo.subject,
              registrationDate: registerInfo.day_of_week + registerInfo.start_time,
              studentName: registerInfo.student_first_name + " " + registerInfo.student_last_name,
              contactFirstName: registerInfo.parent_first_name,
              contactLastName: registerInfo.parent_last_name,
              email: registerInfo.email,
              phone: registerInfo.telephone,
        };
    });
    return transformedCourses;
}

export async function getConfirmation(): Promise<scheduleCardProp[]>{
    const results = await database.query<scheduleResult>(
         `SELECT r.registration_id, s.student_first_name, s.student_last_name, c.course_title, c.subject, t.day_of_week, t.start_time, parent_first_name, parent_last_name, email, telephone
         FROM registration as r
            JOIN offering as o 
	            ON r.offering_id = o.offering_id
            JOIN timeslot as t
	            ON o.timeslot_id = t.timeslot_id
            JOIN student as s
	            ON r.student_id = s.student_id
            JOIN courses as c
	            ON c.id = o.course_id
            JOIN customer as p
	            ON p.customer_id = s.customer_id
        WHERE r.status = 'confirmed'; `);
    
    const content = results.rows;

    const transformedCourses = content.map((scheduleInfo)=>{
        return{
            registrationId: scheduleInfo.registration_id,
            courseName: scheduleInfo.course_title,
            subject: scheduleInfo.subject,
            dayOfWeek: scheduleInfo.day_of_week,
            scheduleTime: scheduleInfo.start_time,
            studentName: scheduleInfo.student_first_name + " " + scheduleInfo.student_last_name,
            contactFirstName: scheduleInfo.parent_first_name,
            contactLastName: scheduleInfo.parent_last_name,
            email: scheduleInfo.email,
            phone: scheduleInfo.telephone,
        }
    });

    return transformedCourses;
}

export async function updateRegistration(registrationId: number, action: "confirm"| "cancel" | "finish"){
    const statuses = {
        confirm : "confirmed",
        cancel: "cancelled",
        finish: "ended"
    }

    const requiredStatuses ={
        confirm: "pending",
        cancel: "pending",
        finish: "confirmed"
    }

    const status = statuses[action]
    const requiredStatus = requiredStatuses[action]

    const result = await database.query(
        `UPDATE registration
        SET status = $1
        WHERE registration_id = $2
        AND status = $3
        RETURNING registration_id, status`,
        [status,registrationId,requiredStatus]
    );

    return result.rows[0];
}
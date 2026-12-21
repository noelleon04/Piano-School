import "server-only"
import { database } from "./connection";
import { Offering } from "@/app/Components/CourseBooks/CourseBook.types";

import { QueryResultRow } from "pg";

interface OfferingRow extends QueryResultRow{
    offering_id: number;
    day_of_week: string;
    start_time: string;
    end_time: string;
    course_id: string;
    is_visible: boolean;
    is_open_for_registration: boolean;
    capacity: number;
}

export async function getOffering() :  Promise<Offering[]>{
    const results = await database.query<OfferingRow>(
    `SELECT offering_id, day_of_week, start_time, end_time,
            c.course_id, is_visible, is_open_for_registration, capacity
     FROM offering AS o
     JOIN courses AS c
         ON o.course_id = c.id
     JOIN timeslot AS t
         ON o.timeslot_id = t.timeslot_id
     WHERE (
         o.is_open_for_registration
         AND o.capacity > (
             SELECT COUNT(*)
             FROM registration AS r
             WHERE r.offering_id = o.offering_id
               AND r.status IN ('pending', 'confirmed')
         )
     );`
);
    
    const offeringResults = results.rows;

    const transformedCourses = offeringResults.map((offering)=>{
        return{
              offeringId: offering.offering_id,
              dayOfWeek: offering.day_of_week,
              startTime: offering.start_time,
              endTime: offering.end_time,
              courseId: offering.course_id,
              isVisible: offering.is_visible,
              isOpen: offering.is_open_for_registration,
              capacity: offering.capacity,
        }
    })

    return transformedCourses;
}

export async function getCourseOffering(courseId:string): Promise<Offering[]>{
    const result = await database.query<OfferingRow>( 
        `SELECT offering_id,day_of_week, start_time, end_time, c.course_Id, is_visible, is_open_for_registration, capacity
        FROM offering AS o
        JOIN courses AS c
	        ON o.course_id = c.id
        JOIN timeslot AS t
	        ON o.timeslot_id = t.timeslot_id
        WHERE c.course_id = $1 AND (o.is_open_for_registration AND o.capacity > 
            (SELECT COUNT (*) AS occupied_seats
	            FROM registration AS r
	            WHERE r.offering_id = o.offering_id
		            AND r.status IN('pending', 'confirmed')
                    )
	        ) ;`,[courseId]
    );

    const offeringResult = result.rows;
    
        const transformedCourses = offeringResult.map((offering)=>{
        return{
              offeringId: offering.offering_id,
              dayOfWeek: offering.day_of_week,
              startTime: offering.start_time,
              endTime: offering.end_time,
              courseId: offering.course_id,
              isVisible: offering.is_visible,
              isOpen: offering.is_open_for_registration,
              capacity: offering.capacity,
        }
    });
    
    return transformedCourses;
}
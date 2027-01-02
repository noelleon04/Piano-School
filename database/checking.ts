import "server-only"
import { PoolClient } from "pg";
import { database } from "./connection";

type ExistingRegistration = {
    registration_id: number;
    offering_id: number;
    parent_first_name: string;
    parent_last_name: string;
    email: string;
    telephone: string;
    student_first_name: string;
    student_last_name: string;
};

export async function checkOfferingAvailability(client: PoolClient, offeringId : number){
    const result = await client.query(
        `SELECT (o.is_open_for_registration AND o.capacity > 
            (SELECT COUNT (*) AS occupied_seats
	            FROM registration AS r
	            WHERE r.offering_id = o.offering_id
		            AND r.status IN('pending', 'confirmed')
	        ) 
                    )As Availability
        fROM offering AS o
        WHERE offering_id = $1; `, [Number(offeringId)])
        const availability = result.rows[0]?.availability ?? false;
        return availability;
}

export async function findUniqueId(client:PoolClient,uniqueId: string) : Promise<ExistingRegistration |null>{
    const result = await client.query<ExistingRegistration>(
          `SELECT r.registration_id, c.parent_first_name, c.parent_last_name, c.email, c.telephone, s.student_first_name, s.student_last_name, r.offering_id
          FROM registration AS r
          JOIN student AS s
            ON r.student_id = s.student_id
        JOIN customer AS c
            on s.customer_id = c.customer_id
          WHERE submission_id = $1;   `, [uniqueId])

    return result.rows[0]?? null;
}

export async function lockUniqueId(client:PoolClient,offeringId: number){
    const result = await client.query(
        `SELECT *
        FROM offering AS o 
        WHERE o.offering_id  = $1
        FOR UPDATE; `, [offeringId]
    )

    return result.rows[0] ?? null;

}

export async function checkRegistrationExists(registrationId: number) {
    const result = await database.query(
        `SELECT registration_id
         FROM registration
         WHERE registration_id = $1`,
        [registrationId]
    );

    return result.rows.length > 0;
}


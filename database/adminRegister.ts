import { database } from "./connection";

export async function addAdmin(username: string, password: string){
    const result = await database.query(`  
        INSERT INTO piano_admin (username, password_hash)
        VALUES($1,$2)
        RETURNING admin_id`,[username,password])

        return result.rows[0];
}
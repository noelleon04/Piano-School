import { database } from "./connection";

export type admin = {
    username: string;
    password_hash: string;
}

export async function addAdmin(username: string, password: string){
    const result = await database.query(`  
        INSERT INTO piano_admin (username, password_hash)
        VALUES($1,$2)
        RETURNING admin_id`,[username,password])

        return result.rows[0];
}

export async function checkAdmin(username:string){
    const result = await database.query<admin>(`
        SELECT username, password_hash 
        FROM piano_admin
        WHERE username = $1
        `, [username])

        return result.rows[0];
}
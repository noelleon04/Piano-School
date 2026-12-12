import "server-only";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

//define the type for the login
type Login = {
    userName : string;
    loginComplete : boolean;
}

//export the function to be used the check Login
export default async function checkLogin(){
    //use the secreteSession in .env file as key 
    const secretSession = process.env.ADMIN_SESSION_SECRET;
    // check if the session key is correct
    if (!secretSession || secretSession.length < 32){
        throw new Error(
            "The server session secret is missing or too short."
        );
    }
    // use getIronSession and set what the cookie will look like. it will return empty if there is not cookie, and if there is cookie it will return a {} object with loginComplete
    return getIronSession<Login>(
        await cookies(),
        {
            password: secretSession,
            cookieName:"admin_login",
            ttl: 5* 60,
            cookieOptions: {
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
            }
        }
    )
}
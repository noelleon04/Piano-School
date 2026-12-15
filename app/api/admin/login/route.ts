import * as argon2 from "argon2"
import { checkAdmin } from "@/database/adminRegister";
import checkLogin from "@/database/lib/adminReceipt";

export async function POST (request:Request){
    const data = await request.formData();

    const action = data.get("action");
    const username = data.get("username");


    console.log(username);
    
    if(action == "login"){
        const username = data.get("username");
        const password = data.get("password");

        if (
            typeof username !== "string" ||
            username.trim() === "" ||
            username.length > 50 ||
            typeof password !== "string" ||
            password.length === 0
        ) {
            return Response.json(
                { message: "Please enter a valid username and password." },
                { status: 400 }
            );
        }


        const loginInfo = await checkAdmin(username);
    
        if(!loginInfo){
            return Response.json(
                {message: "Something wrong with your userName"},
                {status: 401}
            )
        }

        const passwordMatches = await argon2.verify(
            loginInfo.password_hash,
            password
        );

        if(!passwordMatches){
            return Response.json(
                { message: "Invalid username or password." },
                { status: 401 }
            )
        }

        const session = await checkLogin();

        try{
            session.userName = username;
            session.loginComplete = true;
            await session.save();
        }
        catch(error){
            return Response.json(
                { message: "There was something wrong" },
                { status: 401 }
            )
        }

        return Response.json({
                message: "Welcome!",
            });
    }else{
        const username = data.get("username");

         if (
            typeof username !== "string" ||
            username.trim() === "" ||
            username.length > 50
        ) {
            return Response.json(
                { message: "Please enter a valid username" },
                { status: 400 }
            );
        }


        const logoutSession =  await checkLogin();
        try{
            logoutSession.destroy();
        }
        catch(error){
            return Response.json(
                {message: "something went wrong with logging out"},
                {status:400 }
            )
        }

        return Response.json({
            message: "Logged out!",
        })

    }
   

}
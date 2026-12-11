
import { addAdmin } from "@/database/adminRegister";
import checkLogin from "@/database/lib/adminReceipt";
import * as argon2 from "argon2"

function hasCaptial(password: string){
    for(const letter of password){
        if(letter >= 'A' && letter <= 'Z'){
            return true;
        }
    }
    return false;
}

function hasSepcialCharacter(password:string){
    const specialCharacter = "!@#$%^&*()_+-=[]{}|;:'\",.<>/?`~\\";

    for(const letter of password){
        if(specialCharacter.includes(letter)){
            return true;
        }
    }
    return false;
}

export async function POST (request:Request) {
    const session = await checkLogin();

    if (session.loginComplete !== true) {
        return Response.json(
            { message: "Please log in before adding an administrator." },
            { status: 401 }
        );
    }

    const data = await request.formData();
    
    const username = data.get("username")
    const password = data.get("password")
    const confirmedPassword = data.get("confirmPassword")

    console.log(username);

    if(typeof username !== "string" || username.trim() === "" || username.trim().length > 100  ){
        return Response.json(            
            {message:"Your username is not formatted properly"},
            {status: 400}
        );
    }

    if(typeof password !== "string" || password.trim() === "" || password.trim().length > 100){
        return Response.json(
            {message:"Please enter a properly formatted password"},
            {status: 400}
        )
    }

    if(!hasCaptial(password.trim())){
        return Response.json(
            {message: "Your password needs at least one capital letter" },
            {status: 400}
        )
    } 

    if(!hasSepcialCharacter(password.trim())){
        return Response.json(
            {message: "Your password requires at least one special character"},
            {status:400}
        )
    }

    if(password.trim().length < 8){
        return Response.json(
            {message: "Your password requires to be at least 8 characters"},
            {status:400}
        )
    }

    if(password !== confirmedPassword){
        return Response.json(
            {message: "Your 2 passwords do not match"},
            {status:400}
        )
    }

    const hash = await argon2.hash(password);

    try{
        const adminRegister = await addAdmin(username,hash);
        if(!adminRegister){
            return Response.json(
                {message: "username and password not found"},
                {status:404}
            )
        }
    }
    catch(error){
        console.log(error);
              return Response.json(
                {
                    message: "This did not save, The User name you have entered might be the same"
                },
                {status: 500}
            )
    }

    
    return Response.json({message: `You have successfully added ${username} to the system`})
}

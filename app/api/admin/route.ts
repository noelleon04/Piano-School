

export async function POST (request:Request) {
    const data = await request.formData();
    
    const username = data.get("username")
    const password = data.get("password")

    console.log(username);

    if(typeof username !== "string" || username.trim() === "" || username.trim().length > 100  ){
        return Response.json(            
            {message:"Your username is not formatted properly"},
            {status: 400}
        );
    }

    if(typeof password !== "string" || password.trim() === "" || username.trim().length > 100){
        return Response.json(
            {message:"Youra password is empty or it was too long"},
            {status: 400}
        )
    }

    if(password )


    return Response.json({message: "Good Job"})
}
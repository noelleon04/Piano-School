

export async function POST (request:Request) {
    const data = await request.formData();
    
    const username = data.get("username")
    console.log(username);

    if(typeof username !== "string" || username.trim() === "" || username.trim().length > 100  ){
        return Response.json(            
            {message:"Your username is not formatted properly"},
            {status: 400}
        );
    }else{
        return Response.json(
            {message: "Good Job"}
        )
    }
}
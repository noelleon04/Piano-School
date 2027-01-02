import { checkOfferingAvailability } from "@/database/checking";
import { addCustomer } from "@/database/customer";
import { addStudent } from "@/database/student";
import { addRegistration } from "@/database/registration";
import { findUniqueId } from "@/database/checking";
import { database } from "@/database/connection";
import { lockUniqueId } from "@/database/checking";
import { getRegistrationSession } from "@/database/lib/registrationReceipt";
import { updateRegistration } from "@/database/registration";
import { checkRegistrationExists } from "@/database/checking";
import checkLogin from "@/database/lib/adminReceipt";


export async function POST(request: Request) {
    const formData = await request.formData();
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const telephone = formData.get("phone");
    const studentFirstName = formData.get("studentFirstName");
    const studentLastName = formData.get("studentLastName");
    const offeringId = formData.get("offeringId");
    const uniqueId = formData.get("submissionId");




    if (typeof firstName !== "string" || firstName.trim() === "" || firstName.trim().length > 100) {
        return Response.json(
            { message: "Enter a parent first name between 1 and 100 characters long." },
            { status: 400 }
        );
    }

    if (typeof lastName !== "string" || lastName.trim() === "" || lastName.trim().length > 100) {
        return Response.json(
            { message: "Enter a parent last name between 1 and 100 characters long." },
            { status: 400 }
        );
    }

    // This checks the email's basic format, not whether the mailbox exists.
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return Response.json(
            { message: "Enter a valid email address." },
            { status: 400 }
        );
    }

    if(typeof telephone !== "string"|| telephone.trim() === ""|| telephone.trim().length > 20){
        return Response.json(
            {message: "Enter a valid telephone."},
            {status:400}
        )
    }

    if (typeof studentFirstName !== "string" || studentFirstName.trim() === "" || studentFirstName.trim().length > 100) {
        return Response.json(
            { message: "Enter a student first name between 1 and 100 characters long." },
            { status: 400 }
        );
    }

    if (typeof studentLastName !== "string" || studentLastName.trim() === "" || studentLastName.trim().length > 100) {
        return Response.json(
            { message: "Enter a student last name between 1 and 100 characters long." },
            { status: 400 }
        );
    }

    if(!offeringId){
        return Response.json(
        {message:"Unfortuantely this time has already been booked. Please select a new time or contact the customer support"},
        {status: 400}
        )
    }

    const telephoneSubmit = telephone.trim();
    const firstNameSubmit = firstName.trim();
    const lastNameSubmit = lastName.trim();
    const emailSubmit = email.trim();
    const studentFirstNameSubmit = studentFirstName.trim();
    const studentLastNameSubmit = studentLastName.trim();
    const offeringAsNumber = Number(offeringId);

    if(
        offeringAsNumber <=0||
        !Number.isSafeInteger(offeringAsNumber)||
        offeringAsNumber > 2147483647
        ){
        return Response.json(
            {message: "Invalid offering ID."},
            {status :400}
        )
    }

        if(typeof uniqueId !== "string"){
        return Response.json(
            {message: "missing or invalid submission ID."},
            {status: 400}
        )
    }

    const session = await getRegistrationSession();
   
    const client = await database.connect();

    try{

        await client.query("BEGIN")

        const lockedOffering = await lockUniqueId(client, offeringAsNumber);

        if(lockedOffering == null){
            await client.query("ROLLBACK");
            return Response.json(
                    {message: "You selected a time slot that was not valid , please try again "},
                    {status: 400}
            )

        }

        const isFound = await findUniqueId(client,uniqueId);
            if(isFound == null){
                const isAvailable = await checkOfferingAvailability(client,offeringAsNumber);

                if(!isAvailable){
                    await client.query("ROLLBACK");
                    return Response.json(
                        {message: "Sorry, this timeslot has already been booked, please choose another option or contact customer support"},
                        {status: 400}
                    )
                }
                
            const customerId = await addCustomer(client,firstNameSubmit,lastNameSubmit,email,telephoneSubmit);
            const studentId = await addStudent(client,customerId,studentFirstNameSubmit, studentLastNameSubmit );
            await addRegistration(client, studentId, offeringAsNumber, uniqueId);

            await client.query("COMMIT");

  
        }else{
            const detailsMatch =
            isFound.parent_first_name === firstNameSubmit &&
            isFound.parent_last_name === lastNameSubmit &&
            isFound.email === emailSubmit &&
            isFound.telephone === telephoneSubmit &&
            isFound.student_first_name === studentFirstNameSubmit &&
            isFound.student_last_name === studentLastNameSubmit &&
            isFound.offering_id === offeringAsNumber;
            await client.query("ROLLBACK");

            if (!detailsMatch) {
                return Response.json(
                    { message: "This submission ID was already used with different details." },
                    { status: 409 }
                );
            }
        }

        }catch{
            await client.query("ROLLBACK");
            return Response.json(
                {message: "Sorry, something went wrong with adding you to the system, please contact customer support"},
                {status: 400}
            )
        }finally{
            client.release();
        }

        try {
            session.registrationComplete = true;
            await session.save();
        } catch(error) {
            return Response.json(
                {
                    message:
                    "Your registration was received, but confirmation could not be opened. Please retry the same submission.",
                },
                { status: 500 }
            );
        }
        return Response.json({
            message: "Your registration request has been received.",
        });
    }

// we are using request.json() inorder to grab the information from the request, we will send a JSON() and match the names to fill in our variables.
    export async function PATCH(request:Request){

    const session = await checkLogin();

    if (session.loginComplete !== true) {
        return Response.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }
    
        let data; 
        try {
            data = await request.json();
        } catch {
            return Response.json(
                { message: "Request must contain valid JSON." },
                { status: 400 }
            );
        }

        if (!data || typeof data !== "object" || Array.isArray(data)) {
            return Response.json(
                { message: "Invalid request body" },
                { status: 400 }
            );
        }

        const registrationId = data.registrationId;
        const action = data.action;

        if (action !== "confirm" && action !== "cancel" && action !== "finish" ){
            return Response.json(
                {message: "Invalid action"},
                {status: 400}
            );
        }

        if(
            typeof registrationId !== "number" || 
            !Number.isSafeInteger(registrationId) ||
            registrationId <= 0
        ){
            return Response.json(
                {message: "Invalid registration ID"},
                {status: 400}
            );
        }

        try{
        const registration = await updateRegistration(registrationId,action);
        if(!registration){
            const exists = await checkRegistrationExists(registrationId);

            if(!exists){
                return Response.json(
                    {message:"Registration not found"},
                    {status:404}
                );
            }

            return Response.json(
                {message:"This registration has already been updated. Please refresh the page."},
                {status:409}
            );

        }
        } catch{
            return Response.json(
                {
                    message: "This did not save, there was a problem"
                },
                {status: 500}
            )
        }
        return Response.json({message: "All is good"});
    }
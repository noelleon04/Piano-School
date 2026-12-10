
import AdminPage from "./AdminPageClient";
import { getRegistration, getConfirmation } from "@/database/registration"
import checkLogin from "@/database/lib/adminReceipt";
import { redirect } from "next/navigation";

export default async function loadAdminPage(){

    // check if the session is true.

    const session = await checkLogin();

    if(session.loginComplete !== true){
        redirect("/admin/login")
    }

    
    const registrations = await getRegistration();
    const schedule = await getConfirmation();

    return (
        <AdminPage registrationCards = {registrations} scheduleCards= {schedule} ></AdminPage>
    )

}
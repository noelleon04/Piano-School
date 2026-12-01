
import AdminPage from "./AdminPageClient";
import { getRegistration, getConfirmation } from "@/database/registration"

export default async function loadAdminPage(){
    const registrations = await getRegistration();
    const schedule = await getConfirmation();

    return (
        <AdminPage registrationCards = {registrations} scheduleCards= {schedule} ></AdminPage>
    )

}
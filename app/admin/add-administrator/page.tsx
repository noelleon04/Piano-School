import { redirect } from "next/navigation";
import checkLogin from "@/database/lib/adminReceipt";
import AddAdministratorClient from "./AddAdministratorClient";

export default async function AddAdministratorPage() {
    const session = await checkLogin();

    if (session.loginComplete !== true) {
        redirect("/admin/login");
    }

    return <AddAdministratorClient />;
}

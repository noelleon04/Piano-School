"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import type { NavProps } from "./admin.types";

type LogoutButtonProps = NavProps & {
    className: string;
    children: ReactNode;
};

export default function LogoutButton({ userName, className, children }: LogoutButtonProps) {
    const router = useRouter();

    async function handleLogout() {
        const formData = new FormData();
        formData.set("username", userName);
        formData.set("action", "logout");

        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { logout: "logout/json" },
                body: formData,
            });
            const data = await response.json();
            if (response.ok) {
                router.replace("/admin/login");
            }
            alert(data.message);
        } catch (error) {
            console.log(error);
            alert(error);
        }
    }

    return (
        <button type="button" className={className} onClick={handleLogout}>
            {children}
        </button>
    );
}

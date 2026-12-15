"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import { NavProps } from "./admin.types";
import { useRouter } from "next/navigation";


export default function AdminBar({userName} : NavProps ) {
    const pathname = usePathname();
    const router = useRouter();
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <Link href="/Testing/AdminPage" className={styles.brand}>
                    <span className={styles.brandMark} aria-hidden="true">P</span>
                    <span>PianoSchool<span className={styles.brandCaption}>Administration</span></span>
                </Link>
                <nav aria-label="Administration" className={styles.navigation}>
                    <Link href="/Testing/AdminPage" aria-current={pathname === "/Testing/AdminPage" ? "page" : undefined} className={styles.link}>Registration</Link>
                    <span className={styles.label}>Confirmed Classes</span>
                    <span className={styles.label}>Students</span>
                    <Link href="/admin/add-administrator" aria-current={pathname === "/admin/add-administrator" ? "page" : undefined} className={styles.link}>Add administrator</Link>
                    <button className = {styles.link} onClick = {async ()=>{

                        const formData = new FormData();

                        formData.set("username", userName);
                        formData.set("action", "logout");

                        try{
                            const response = await fetch("/api/admin/login",{
                                method: "POST",
                                headers: { "logout": "logout/json" },
                                body: formData
                            });
                            const data = await response.json()
                            if(!response.ok){
                                alert(data.message);  
                            }else{
                                router.replace("/admin/login")
                                alert(data.message);
                            }
                        }
                        catch(error){
                            console.log(error);
                            alert(error);
                        }
                    }}><span className ={styles.userNameLabel}>Welcome: {userName}</span><span className = {styles.logout}>Log Out</span></button>
                </nav>
            </div>
        </header>
    );
}

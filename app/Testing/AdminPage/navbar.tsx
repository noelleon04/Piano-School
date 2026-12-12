"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import { NavProps } from "./admin.types";

export default function AdminBar({userName} : NavProps ) {
    const pathname = usePathname();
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
                    <button className = {styles.link}><span className ={styles.userNameLabel}>Welcome: {userName}</span><span className = {styles.logout}>Log Out</span></button>
                </nav>
            </div>
        </header>
    );
}

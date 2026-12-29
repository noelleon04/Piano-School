"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import { NavProps } from "./admin.types";
import LogoutButton from "./LogoutButton";


export default function AdminBar({userName} : NavProps ) {
    const pathname = usePathname();
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <Link href="/Testing/AdminPage" className={styles.brand}>
                    <Image src="/Images/PenguinLogo.png" width={210} height={140} alt="LC Academy administration" />
                </Link>
                <nav aria-label="Administration" className={styles.navigation}>
                    <Link href="/Testing/AdminPage" aria-current={pathname === "/Testing/AdminPage" ? "page" : undefined} className={styles.link}>Registration</Link>
                    <span className={styles.label}>Classes</span>
                    <span className={styles.label}>Students</span>
                    <Link href="/admin/add-administrator" aria-current={pathname === "/admin/add-administrator" ? "page" : undefined} className={styles.link}>Add administrator</Link>
                </nav>
                <LogoutButton className={styles.account} userName={userName}>
                    <span className={styles.userNameLabel}>Welcome: {userName}</span>
                    <span className={styles.logout}>Log Out</span>
                </LogoutButton>
            </div>
        </header>
    );
}

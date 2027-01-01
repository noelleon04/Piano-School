import Image from "next/image";
import siteStyles from "@/app/page.module.css";
import LogoutButton from "./LogoutButton";
import type { NavProps } from "./admin.types";
import styles from "./AdminFooter.module.css";

export default function AdminFooter({ userName }: NavProps) {
    return (
        <footer className={`${siteStyles.footer} ${styles.footer}`}>
            <div className={siteStyles.footerInner}>
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <div className={siteStyles.footerLogo}>
                            <Image src="/Images/PenguinLogo.png" width={192} height={128} alt="LC Academy" />
                        </div>
                        <p>Music &amp; Children’s Enrichment</p>
                    </div>
                    <LogoutButton className={styles.logout} userName={userName}>Log out</LogoutButton>
                </div>
                <div className={siteStyles.footerBottom}>
                    <small>© {new Date().getFullYear()} LC Academy. All rights reserved.</small>
                </div>
            </div>
        </footer>
    );
}

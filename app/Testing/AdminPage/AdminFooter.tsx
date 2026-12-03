import Link from "next/link";
import styles from "./AdminFooter.module.css";

export default function AdminFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <p className={styles.brandName}>PianoSchool</p>
                <nav className={styles.links} aria-label="Footer navigation">
                    <Link href="/">Home</Link>
                    <Link href="/Testing/CourseBooks">Courses</Link>
                </nav>
            </div>
        </footer>
    );
}

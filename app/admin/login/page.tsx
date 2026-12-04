"use client";

import Link from "next/link";
import styles from "./login.module.css";

export default function AdminLoginPage() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.brand} aria-label="PianoSchool home">
                    <span className={styles.brandMark} aria-hidden="true">P</span>
                    PianoSchool
                </Link>
                <span className={styles.headerLabel}>Administration</span>
            </header>

            <main className={styles.main}>
                <section className={styles.card} aria-labelledby="login-heading">
                    <div className={styles.intro}>
                        <p className={styles.eyebrow}>ADMIN PORTAL</p>
                        <h1 id="login-heading">Welcome back</h1>
                        <p className={styles.description}>Log in to your administrator account.</p>
                    </div>

                    {/* Interface only: prevent the browser from submitting credentials. */}
                    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
                        <div className={styles.field}>
                            <label htmlFor="admin-username">Username</label>
                            <input
                                id="admin-username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                autoCapitalize="none"
                                spellCheck={false}
                                placeholder="Enter your username"
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="admin-password">Password</label>
                            <input
                                id="admin-password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button type="button" className={styles.loginButton}>Log in</button>
                    </form>
                </section>
                <p className={styles.footer}>PianoSchool Administration</p>
            </main>
        </div>
    );
}

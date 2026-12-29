"use client";

import Image from "next/image";
import Link from "next/link";
import siteStyles from "../../page.module.css";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";


export default function AdminLoginPage() {
    const router = useRouter();
    return (
        <div className={siteStyles.page}>
            <main className={styles.main}>
                <Link href="/" className={styles.brand}>
                    <Image src="/Images/PenguinLogo.png" width={210} height={140} alt="LC Academy home" />
                </Link>
                <section className={styles.card} aria-labelledby="login-heading">
                    <h1 id="login-heading">Welcome back</h1>

                    {/* Interface only: prevent the browser from submitting credentials. */}
                    <form className={styles.form} onSubmit={ async (event) => {
                        event.preventDefault();
                        const formData = new FormData(event.currentTarget); 
                        const form = event.currentTarget;
                        formData.set("action", "login");
                        try{
                            const response = await fetch("/api/admin/login",{method:"POST", body:formData})
                            const data = await response.json();
                            if(!response.ok){
                                alert(data.message);
                            }else{
                                alert(data.message);
                                form.reset();
                                router.replace("/Testing/AdminPage")
                            }
                        }catch(error){
                            console.log(error);
                            alert("something went wrong");
                        }

                    }}>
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

                        <button type="submit" className={siteStyles.primaryCta}>
                            Log in <span aria-hidden="true">→</span>
                        </button>
                    </form>
                </section>
                <Link href="/" className={styles.backLink}>← Back to main page</Link>
            </main>
        </div>
    );
}

"use client";

import AdminBar from "@/app/Testing/AdminPage/navbar";
import styles from "./page.module.css";
import { NavProps } from "@/app/Testing/AdminPage/admin.types";

export default function AddAdministratorClient({userName }: NavProps) {
    return (
        <div className={styles.page}>
            <AdminBar userName={userName}/>
            <main className={styles.main}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Administration / Team</p>
                    <h1>Add administrator</h1>
                    <p>Enter the account details for a new administrator.</p>
                </div>
                <section className={styles.card} aria-labelledby="account-heading">
                    <div className={styles.cardHeader}>
                        <span className={styles.icon} aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="8" r="3" />
                                <path d="M3 20v-2a6 6 0 0 1 12 0v2M19 8v6M16 11h6" />
                            </svg>
                        </span>
                        <div><h2 id="account-heading">Account details</h2><p>Username and password</p></div>
                    </div>
                    <form className={styles.form} onSubmit={async (event) =>{
                        event.preventDefault();
                        const formData = new FormData(event.currentTarget);
                        const form = event.currentTarget;
                        try{
                            const response = await fetch("/api/admin", {method: "POST", body: formData})
                            const data = await response.json();
                            if(!response.ok){
                                alert(data.message)
                            }else{
                                alert(data.message)
                                form.reset()
                            }
                        }catch(error){
                            console.log(error);
                            alert("something went wrong");
                        }
                    }}>
                        <div className={styles.field}>
                            <label htmlFor="admin-username">Username</label>
                            <input id="admin-username" name="username" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Enter a username" />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="admin-password">Password</label>
                            <input id="admin-password" name="password" type="password" autoComplete="new-password" placeholder="Enter a password" />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="admin-confirm-password">Confirm password</label>
                            <input id="admin-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter the password" />
                        </div>
                        <button className={styles.reserveButton} type = "submit">SUBMIT</button>

                    </form>
                </section>
            </main>
        </div>
    );
}

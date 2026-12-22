"use client"

import styles from "./wave.module.css";


export default function Wave(){
    return(
        <svg className = {styles.wave} viewBox = "0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">

            <path fill= "var(--sage)"  d="M0 70 C415 -72 915 165 1440 23 V110 H0Z">

            </path>
             <path
                fill="none"
                stroke="var(--wave-orange)"
                strokeWidth="1.6"
                opacity="0.8"
                d="M0 48 C455 -52 933 163 1440 9"
            />
        </svg>
    )
}
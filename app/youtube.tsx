"use client"
import styles from "./page.module.css";
import { useState } from "react";

const performanceArray = [
    {
        section: "PIANO PERFORMANCE",
        title: "Clair de lune",
        composer: "Claude Debussy",
        description: "Listen for the pauses between the first few notes. Can you hear the melody grow from a whisper into a wave?",
        symbol: "♫",
        name: "Leon Chang",
        youtubeLink: "https://www.youtube.com/embed/dwkjLyJD28s"
    },
    {
        section: "PIANO PERFORMANCE",
        title: "Für Elise",
        composer: "Ludwig van Beethoven",
        description: "Listen for the familiar opening melody. Can you hear how it returns after each new musical adventure?",
        symbol: "♫",
        name: "Alex Chen",
        youtubeLink: "https://www.youtube.com/embed/VIDEO_ID"
    },
]


export default function StudentShowcasse (){

    const [performanceIndex, setIndex] = useState(0);
    const performanceContent = performanceArray[performanceIndex]

    function moveFoward(){
        const currentIndex = performanceIndex;
        const nextIndex = (currentIndex +1 ) % performanceArray.length;

        if(performanceArray.length == 0 ){
            return;
        }
        setIndex(nextIndex);
    }

    function moveBackwards(){
        const currentIndex = performanceIndex;
        const lastIndex = (currentIndex - 1 + performanceArray.length) % performanceArray.length;
        if(performanceArray.length == 0 ){
            return;
        }
        setIndex(lastIndex);
    }

    return (
        <section className={styles.performanceSection} id="student-performance" aria-labelledby="performance-heading">
            <div className = {styles.sectionHeading}>
                <p className = {styles.sectionLabel}>{performanceContent.section}</p>
                <h2 id="performance-heading">{performanceContent.title}</h2>
                <div className ={styles.composerDescription}>
                    <p>Composer: {performanceContent.composer}</p>
                    <p>{performanceContent.description}</p>
                </div>
                <div className ={styles.studentInfoDiv}>
                    <span className = {styles.musicSymbol}>{performanceContent.symbol}</span>
                    <h3 className ={styles.StudentName}>{performanceContent.name} </h3>
                </div>
            </div>
            <div className = {styles.performanceVideo}>
                <iframe src={performanceContent.youtubeLink}
                        title="Clair de lune - Student Performance"
                        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        loading="lazy"></iframe>
            </div>

            <div className={styles.showcaseBarContainer}>
                <div className ={styles.showcaseBar}>
                    <button><span className={styles.arrowButtons} onClick = {moveBackwards}>{"<-"}</span></button>
                    {performanceArray.map((performance,index)=>{
                        return(
                            <button key={performance.youtubeLink}><span className={performanceIndex == index  ?  styles.rectangle :styles.circles} onClick ={()=>{setIndex(index)}}></span></button>
                        )
                    })}
                    <button><span className={styles.arrowButtons} onClick ={moveFoward}>{"->"}</span></button>
                </div>

            </div>
        </section>
    )
}

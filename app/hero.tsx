"use client"
import styles from "./page.module.css";
import { useState } from "react";
import { useEffect } from "react";

const pictures = [
    {
        name: "picture1",
        src: "/Images/girlPiano.jpg"
    },
    {
        name: "picture2",
        src: "/Images/cat.png"
    },
    {
        name:"picture3",
        src: "/Images/PenguinLogo.png"
    }
]
export default function HeroSection(){
    const [picIndex, setPicIndex ] = useState(0);

    useEffect(()=>{
        const currentIndex = picIndex;
        const nextIndex = (currentIndex +1 ) % pictures.length;
        const timer = setTimeout(()=>{
            setPicIndex(nextIndex);
        },20000);
        // this is the cleanup, whenever something is rendered, it is telling the react state that when it finishes, clear the timer so that there is only one timer.
        return ()=>{
            clearTimeout(timer);
        };
        // this is called a "dependency array" which tells the react component that it will only change this effect IF this component name which is picIndex is changed.
    },[picIndex])

    return(          
        <section className={styles.hero} id="program" aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Music &amp; Children’s Enrichment</p>
            <h1 id="hero-title">Discover the joy of learning and building new skills.</h1>
            <p className={styles.heroIntro}>
              In partnership with Learning Jungle Vaughan, we offer piano lessons for all ages
              and enrichment classes in math, English and French for children on weekends.
              Music Adventure brings music and movement to children ages 1–4 during scheduled
              classroom sessions at the daycare.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href="#programs">
                Explore Our Programs
                <span aria-hidden="true">→</span>
              </a>
              <a className={styles.textLink} href="#about">
                Meet Your Teacher
              </a>
            </div>
          </div>
          <div className ={styles.pictureFrame}>
              <div className={styles.artworkFrame}>

                {pictures.map((picture)=>{
                        const currentIndex = picIndex;
                        const nextIndex = (currentIndex +1 ) % pictures.length;
                        const prevIndex = (currentIndex -1 + pictures.length) % pictures.length;
                        let setCss = ""
                        if(pictures[currentIndex].name === picture.name){
                            setCss = styles.center
                        }else if(pictures[nextIndex].name === picture.name){
                            setCss = styles.right
                        }else if(pictures[prevIndex].name === picture.name){
                            setCss = styles.left
                        }
                    return(
                        <img key={picture.name} src={picture.src} className = {setCss != "" ? setCss : styles.opacityZero }></img>
                    )
                })}

              </div>
              <span className= {`${styles.spark} ${styles.sparkOne} `}></span>
              <span className= {`${styles.spark} ${styles.sparkTwo} `}></span>
              <span className= {`${styles.spark} ${styles.sparkThree} `}></span>
              <img src="/Images/Otter.png" className ={styles.otter}></img>
          </div>
        </section>)

}

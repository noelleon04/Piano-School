"use client"
import styles from "./page.module.css";
import Image from "next/image";
import QuestionCards from "./Components/questions/questionCards";
import { useState } from "react";

const questions = [
    {
    question: "What age can my child start piano lessons?",
    answer: "We recommend starting one-on-one piano lessons around the age of four, depending on your child's readiness and interest. For younger children, our Music Adventure program introduces music through play, rhythm and movement."
},
{
    question: "Am I too old to start learning piano?",
    answer: "Absolutely not! Whether you're discovering piano for the first time or returning after years away, we tailor our lessons to your goals, interests and learning pace."
},
{
    question: "Do I need any previous musical experience?",
    answer: "No previous experience is necessary. We welcome beginners and help students build a strong musical foundation one step at a time."
},
{
    question: "Do I need a piano at home?",
    answer: "Having access to a piano or digital keyboard at home is highly recommended. Regular practice between lessons helps reinforce new skills and build confidence."
},
{
    question: "What is Music Adventure?",
    answer: "Music Adventure is an introduction to music for young children during daycare hours. Through playful activities, rhythm and movement, children explore the world of music while developing their listening and coordination skills."
},
{
    question: "What makes your teaching approach different?",
    answer: "We believe learning should be both enjoyable and purposeful. Our lessons balance creativity and play with structure and discipline, while adapting to each student's individual interests and abilities."
},
{
    question: "How much practice is expected between lessons?",
    answer: "Consistency is more important than practising for long periods. We encourage short, regular practice sessions suited to each student's age, experience and personal goals."
},
{
    question: "Can I learn to play my favourite songs?",
    answer: "Absolutely! Incorporating music you enjoy is a wonderful way to stay motivated while developing the skills and techniques needed to become a confident pianist."
},
{
    question: "What weekend enrichment programs do you offer?",
    answer: "Alongside piano lessons, we offer weekend enrichment programs in mathematics, English and French, giving children opportunities to explore new interests and develop their skills."
},
{
    question: "How do I register for a class?",
    answer: "Visit our Courses section, select the program you're interested in and explore the available class times. Once you've found a suitable time, select Book Now to begin registration."
}
]


export default function Questions(){
    const [openQuestion, setOpen] = useState<number| null>(null);

    return(
        <section className={styles.questionsSection} id="questions" aria-labelledby="questions-heading">
          <div className= {styles.questions}>
            {questions.map((question,index)=>{
                let isOpen = false;
                if(openQuestion == index){
                    isOpen = true;
                }
                return(
                    <QuestionCards question= {question.question} answer = {question.answer} isOpen ={isOpen} onClick ={()=>{openQuestion == index ? setOpen(null): setOpen(index)}}></QuestionCards>
                )
            })}

          </div>
          <div className={styles.questionsTitle}>
            <p className={styles.sectionLabel}>Questions</p>
            <h2 id="questions-heading">Frequently asked questions</h2>
            <Image className={styles.questionsFox} src="/Images/fox.webp" width={400} height={385} alt="" />
          </div>
        </section>
    )
}
       

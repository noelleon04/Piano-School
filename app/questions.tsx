"use client"
import styles from "./page.module.css";
import Image from "next/image";
import QuestionCards from "./Components/questions/questionCards";
import { useState } from "react";

const questions = [
    {
    question: "What age can my child start piano lessons?",
    answer: "We recommend starting one-on-one piano lessons around the age of four, depending on your child's readiness and interest. For younger children, our Music Adventure program introduces the joy of music through play, rhythm and movement."
},
{
    question: "Am I too old to start learning piano?",
    answer: "Absolutely not! It's never too late to discover the joy of playing piano. In an age where AI can do so much for us, there is something incredibly rewarding about developing a skill with your own hands and creating music yourself."
},
{
    question: "Do I need any previous musical experience?",
    answer: "No previous experience is necessary! We welcome complete beginners and guide you through the fundamentals, helping you build a strong musical foundation one step at a time."
},
{
    question: "Do I need a piano at home?",
    answer: "We highly recommend having access to a piano or digital keyboard at home. Regular practice between lessons helps reinforce new skills, build confidence and make the most of each lesson."
},
{
    question: "What is Music Adventure?",
    answer: "Music Adventure is a playful introduction to music for young children at Learning Jungle Vaughan. If you're interested in learning more or having your child participate, please reach out to Leon Chang."
},
{
    question: "What makes your teaching approach different?",
    answer: "We believe learning should be both enjoyable and purposeful. Our approach focuses on developing skills from the ground up, giving students the confidence to take on new challenges while building a strong foundation for long-term growth."
},
{
    question: "How much practice is expected between lessons?",
    answer: "Consistency matters more than the length of each practice session. Just 10-20 minutes of slow, focused and deliberate practice each day can make a meaningful difference in your progress towards your goals."
},
{
    question: "Can I learn to play my favourite songs?",
    answer: "Absolutely! We love incorporating music that you're excited to play. We tailor your lessons around your musical interests while developing the skills and techniques needed to bring your favourite songs to life."
},
{
    question: "What weekend enrichment programs do you offer?",
    answer: "Alongside piano lessons, we offer weekend enrichment programs in mathematics, English and French at Learning Jungle Vaughan. Our dedicated teachers help children build confidence, strengthen their skills and get a head start in their learning."
},
{
    question: "How do I register for a class?",
    answer: "Visit our Courses section, select the program you're interested in and explore the available class times. Once you've found a suitable time, select Book Now to begin registration. We'll then get in touch with you to finalize the details."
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
                    <QuestionCards key={question.question} question= {question.question} answer = {question.answer} isOpen ={isOpen} onClick ={()=>{openQuestion == index ? setOpen(null): setOpen(index)}}></QuestionCards>
                )
            })}

          </div>
          <div className={styles.questionsTitle}>
            <p className={styles.sectionLabel}>Questions</p>
            <h2 id="questions-heading">Frequently asked questions</h2>
            <Image className={styles.questionsCat} src="/Images/cat.png" width={1216} height={1294} sizes="(max-width: 720px) 82px, (max-width: 1250px) 20vw, 250px" alt="" />
          </div>
        </section>
    )
}
       

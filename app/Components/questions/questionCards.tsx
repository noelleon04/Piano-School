"use client"

import styles from "./question.module.css";

type questionProps = {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: ()=>void;
}

export default function QuestionCards( {question, answer,isOpen, onClick} :questionProps  ){
    return(
        <div className= {styles.questionCardContainer}>
            <div className = {styles.questionCards}>
                <h2>{question}</h2>
                <button onClick ={onClick}><span className={`${styles.symbol} ${isOpen ? styles.symbolActive : ""}`}>{isOpen ? "-" : "+"}</span></button>
            </div>
            <p className ={ isOpen ? styles.show : styles.hidden}>{answer}</p>
        </div>

    )

}
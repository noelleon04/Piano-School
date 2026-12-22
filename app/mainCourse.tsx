       "use client"
       import styles from "./page.module.css";
       import { useState } from "react";
       import CourseBook from "./Components/CourseBooks/CourseBook";
       import OpenBook from "./Components/CourseBooks/openBook";
       import { CourseId } from "./Components/CourseBooks/CourseBook.types";
       import { CourseProp } from "./Components/CourseBooks/CourseBook.types";
       import Wave from "./Components/wave/wave";
       import Image from "next/image";
    
    export default function MainCourses({Courses, Offerings}:CourseProp){
            const [idSelected, setId] = useState<CourseId>("English");
            const [isOpen, setOpen] = useState(false);
            const selectedBook = Courses.find((course) =>{
            return course.courseId === idSelected;
             })
                if(!selectedBook){
                    return <p>Course not Found.</p>
                }else{
        return(

            <div className ={styles.courseBackground}>
                <Wave></Wave>
                <div className = {styles.courseContent}>
                    <section className={styles.processSection} id="courses" aria-labelledby="courses offered">
                        <div className={styles.processIntro}>
                            <Image className={styles.courseOwl} src="/Images/owl.webp" width={400} height={438} alt="" />
                            <p className={styles.sectionLabel}>Our Courses</p>
                            <h2 id="process-heading">Discover new passions. Build skills for life.</h2>
                            <p>
                                From music and mathematics to language and creative exploration, our courses are designed to spark curiosity, build confidence, and nurture a lifelong love of learning.
                            </p>
                        </div>
                        <OpenBook
                            courseId={idSelected}
                            courseDetails={selectedBook.courseDetail}
                            isOpen={isOpen}
                            OfferingArray={Offerings}
                            onclick={() => setOpen(false)}
                          />
                        {Courses.map((course)=>{
                        const courseId = course.courseId
                          return (
                                    <CourseBook
                                      key={courseId}
                                      courseId={courseId}
                                      cover={course.cover}
                                      onclick={() => {
                                        setId(courseId);
                                        setOpen(true);
                                      }}
                                    />
                                );
                    })}
                    </section>
                </div>
                <Wave></Wave>

         </div>

           
        )
    }}
      

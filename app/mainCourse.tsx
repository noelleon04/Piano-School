       "use client"
       import styles from "./page.module.css";
       import { useState } from "react";
       import CourseBook from "./Components/CourseBooks/CourseBook";
       import OpenBook from "./Components/CourseBooks/openBook";
       import { CourseId } from "./Components/CourseBooks/CourseBook.types";
       import { CourseProp } from "./Components/CourseBooks/CourseBook.types";



    const processSteps = [
        {
        title: "Shape the concept",
        description:
        "Explore suitable ages, the learning environment, and the goals a daycare may want the program to support.",
        },
        {
            title: "Plan together",
            description:
            "Consider a practical format around space, scheduling, group size, equipment, and staffing.",
        },
         {
            title: "Confirm the details",
            description:
            "Confirm what information and approvals would be needed before any program could be offered to families.",
        },
    ];
    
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
            <section className={styles.processSection} id="courses" aria-labelledby="courses offered">
                <div className={styles.processIntro}>
                    <p className={styles.sectionLabel}>Our Courses</p>
                    <h2 id="process-heading">Discover new passions. Build skills for life.</h2>
                    <p>
                        From music and mathematics to language and creative exploration, our courses are designed to spark curiosity, 
                        build confidence, and nurture a lifelong love of learning.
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
        )
    }}
      
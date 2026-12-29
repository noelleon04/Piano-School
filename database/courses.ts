import "server-only"
import { database } from "./connection"
import { ColourTheme, Course } from "@/app/Components/CourseBooks/CourseBook.types";



import type { QueryResultRow } from "pg";  

interface CourseRow extends QueryResultRow{
  id: number;
  course_id: string;
  course_title: string;
  symbol: string;
  subject: string;
  theme: ColourTheme;
  details: string;
  format_summary: string;
  description: string;
  pricing_summary: string;
  dispaly_order:number;
  experience: string;
  teachingApproach: string;
  equipment: string;
  practice:string;
}

export async function getCourses() : Promise<Course[]>{
    const results =  await database.query<CourseRow>("SELECT * FROM courses ORDER BY display_order ASC");
    const content = results.rows;

    const transformedCourses = content.map((course)=>{
        return {
            courseId: course.course_id,
            cover: {
                courseTitle: course.course_title,
                symbol: course.symbol,
                subject:course.subject,
                theme: course.theme,
            },
            courseDetail:{
                courseTitle: course.course_title,
                details: course.details,
                format: course.format_summary,
                description: course.details,
                pricing: course.pricing_summary,
                experience: course.experience,
                teachingApproach: course.teachingApproach,
                equipment: course.equipment,
                practice: course.practice,
            }
        }
    })

    return transformedCourses;
}

export async function getCourse(courseId:string):Promise<Course>{
    const result = await database.query<CourseRow>("SELECT * FROM courses WHERE course_id = $1", [courseId]);
    const course = result.rows[0];
    if (!course) {
        throw new Error("Course not found");
    }
    const transformedCourse: Course = {
        courseId: course.course_id,
        cover: {
            courseTitle: course.course_title,
            symbol: course.symbol,
            subject: course.subject,
            theme: course.theme,
        },
        courseDetail: {
                courseTitle: course.course_title,
                details: course.details,
                format: course.format_summary,
                description: course.details,
                pricing: course.pricing_summary,
                experience: course.experience,
                teachingApproach: course.teachingApproach,
                equipment: course.equipment,
                practice: course.practice,
        },
    };
return transformedCourse;
}

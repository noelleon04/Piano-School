import Home from "./mainClient";
import { getCourses } from "@/database/courses";
import { getOffering } from "@/database/offering";


export default async function loadHome(){
  const courses = await getCourses();
  const offering = await getOffering();
  return <Home Courses= {courses} Offerings= {offering}></Home>
}
   
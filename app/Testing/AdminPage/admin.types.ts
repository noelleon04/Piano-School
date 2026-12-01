export type AdminCardProp = {
    courseName: string;
    subject: string;
    registrationDate: string;
    studentName: string;
    contactFirstName: string;
    contactLastName: string;
    email: string;
    phone: string;
}

export type allAdminProps = {
    registrationCards : AdminCardProp[];
    scheduleCards : scheduleCardProp[];

}

export type registrationResult ={
    course_title: string;
    subject: string;
    student_first_name: string;
    student_last_name: string;
    day_of_week: string;
    start_time: string;
    parent_first_name: string;
    parent_last_name: string;
    telephone: string;
    email: string;
}

export type scheduleCardProp = {
    courseName: string;
    dayOfWeek: string;
    scheduleTime: string;
    studentName: string;
    contactFirstName: string;
    contactLastName: string;
    email: string;
    phone: string;
}

export type scheduleResult = {
    course_title: string;
    subject: string;
    student_first_name: string;
    student_last_name: string;
    day_of_week: string;
    start_time: string;
    parent_first_name: string;
    parent_last_name: string;
    telephone: string;
    email: string;
}
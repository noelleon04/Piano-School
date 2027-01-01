export type AdminCardProp = {
    registrationId: number;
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
    userName: string;

}

export type NavProps = { 
    userName : string;
}

export type registrationResult ={
    registration_id: number;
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
    registrationId: number;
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
    registration_id: number;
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

export type uniqueDays = 
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday"
    | "Sunday"
    | "No Confirmed Classes :("

export type dayOrder =[
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
]

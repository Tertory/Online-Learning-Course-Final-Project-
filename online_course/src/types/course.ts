export interface CourseDetail{
    id:string;
    title:string;
    duration:string;
}

export interface Course{
    id:string;
    name:string;
    description:string;
    category:string;
    image:string;
    coursesDtl:CourseDetail[];
}
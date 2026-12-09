import { z} from "zod";
const clean=(text)=>text.replace(/[<>]/g,"");
const studentSchema=z.object({
    name:z.coerce.string().trim().min(4,"Name must be at least 4 characters long").max(20,"Name must be at most 20 characters long").trim()
    .regex(/^[a-zA-Z\s .]+$/,"Name can only contain letters and spaces").transform(clean),

    email:z.email("enter valid email"),
    age:z.coerce.number({message: "Age must be a number"}).int("Age must be an whole number")
    .min(18,"Age must be at least 18").max(60,"Age must be at most 60"),

    course: z.enum(["CSE","IT","ECE","CSBS"],{
        message: "Select a course",
    }),
}
) ;
export default studentSchema
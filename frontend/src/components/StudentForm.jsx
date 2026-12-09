import { useForm } from "react-hook-form"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import studentSchema from "@/lib/studentSchema"

const StudentForm = ({addOn}) => {
    const {
    register,
    handleSubmit,reset,
    formState: { errors },
  } = useForm({resolver:zodResolver(studentSchema)})
  const submit=(data)=>{
    addOn(data);
    reset();
  }
  return (
    <div>
        <form onSubmit={handleSubmit(submit)}>
          <br></br>
            <input placeholder="enter the name" {...register("name")}/>
            <p>{errors.name?.message}</p>

            <input placeholder="enter the email" {...register("email")}/>
            <p>{errors.email?.message}</p>

            <input placeholder="enter the age" {...register("age")}/>
            <p>{errors.age?.message}</p>

            <select {...register("course")}>
                <option>CSE</option>
                <option>IT</option>
                <option>ECE</option>
                <option>CSBS</option>

            </select>
            <p>{errors.course?.message}</p>
            <button type="submit">add Student</button>
        </form>

    </div>
  )
}

export default StudentForm

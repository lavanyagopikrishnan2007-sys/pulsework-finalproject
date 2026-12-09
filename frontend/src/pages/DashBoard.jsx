import React from 'react'
//import Studentcard from '../components/Studentcard'
import {Button} from "@/components/ui/button"
import StudentForm from '../components/StudentForm'
import StudentDetails from '@/components/StudentDetails'
import{ useEffect,useState} from "react"
import socket from "../services/socket";
function DashBoard(){
  //onst [students,setStudents]=useState([]);
  useEffect(()=>{
    //Connect to backend
    socket.on("connect",() =>{
      console.log("Connected to server:",socket.id);
    });
    //check connection error
    socket.on("conect_error",(error)=>{
      console.log("Connection error:",error.message);
    });

    //Cleanup when componenets closes
    return ()=>{
      socket.off("connect");
      socket.off("connect_error");
    };
    
  },[]);


  return (
    // <div className = "flex-1 bg-green-100 p-7">
    //     <h1 className = "mb-5 text-4xl font-bold">Dashboard</h1>
    //     <div className ="grid grid-cols-3"> 
    //         <Studentcard
    //         Name ="Aswatha"
    //         roll="03"/>
    //         <Studentcard
    //         Name ="Kavisri"
    //         roll="23"/>
    //         <Studentcard
    //         Name ="Sindhigaa"
    //         roll="51"/>
           
    //      </div>

    // </div>
    <>
    <h4>Hi Students</h4>
    <h6>Dashboard </h6>
   
    

    </>
  )
}

export default DashBoard
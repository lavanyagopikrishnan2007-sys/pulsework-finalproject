import React from 'react'
import { useState,useEffect} from 'react'

const UserInput = () => {
    const [Name,SetName]=useState("");
    useEffect(()=>{
            console.log("Changing",Name);
        },[Name]);
  return (
    <div>
        <h3>Userinput</h3>
        <input type="text" placeholder='Enter your name' value={Name} onChange={(t)=>SetName(t.target.value)}/>
        <p> Welcome {Name}!</p>
    </div>
  )
}

export default UserInput
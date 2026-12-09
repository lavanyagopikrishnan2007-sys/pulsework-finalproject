import {useState} from "react";
import {loginStudent} from "../services/studentApi";
function Login(){
  const[email, setEmail]=useState("");
  const[password,setPassword]=useState("");
  const handleLogin=async(e)=>{
    e.preventDefault();
    try{
      const response=await loginStudent({
        email: email,
        password: password
      });
      alert(response.message);
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
  
    }
  }
return (
  <form onSubmit={handleLogin}>
    <h2>Student Login</h2>
    <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
    <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
    <button type="submit">Login</button>
    <br></br>
  </form>
)
};

export default Login
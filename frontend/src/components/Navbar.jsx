import React from 'react'
import {Link} from "react-router-dom"

function Navbar(){
    return(
        <nav className="bg-blue-400 text-2xl p-4 text-purple">
            <h1 className="text-xl font-bold">Student Management System</h1>
            <Link to="/register" className="text-white hover:text-gray-300">Register</Link>
            <Link to="/login" className="text-white hover:text-gray-300 ml-4">Login</Link>
        </nav>
    )
}

export default Navbar
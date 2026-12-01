import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()
    const handleLogin=(e)=>{
        e.preventDefault();
        if(username==="admin" && password==="1234"){
            localStorage.setItem("token","loggedIn")
            localStorage.setItem("username",username)
            navigate("/dashboard")
        }
        else{
            alert("Invalid username or password")
        }

    }
  return (
    <div>
        <h1>Login Page</h1>
        <form action="" onSubmit={handleLogin}>
            <input type="text" placeholder='Username'  onChange={(e)=>{setUsername(e.target.value)}}/>
        <br /><br />
         <input type="text" placeholder='password' onChange={(e)=>{setPassword(e.target.value)}} />
        <br /><br />
        <button type='submit'>Contact</button>
        </form>
        
    </div>
  )
}

export default Login
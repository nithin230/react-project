import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Contact = () => {
  const navigate=useNavigate();
     useEffect(()=>{
          document.title=`Contact page`
        },[])
  return (
    <div>
        <h1>Contact Page</h1>
        <button onClick={()=>{navigate("/contact/info")}}>Contact Info</button>
        <button onClick={()=>{navigate("/contact/form")}}>Contact Form</button>
        <hr />
        <Outlet/>
    </div>
  )
}

export default Contact
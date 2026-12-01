import React from 'react'

const ProtectedRoute = () => {
 const token=localStorage.getItem("token");
    if(!token){
        return <Navigate to="/login"/>
    }
     else{
        return <Outlet/>
    }
}

export default ProtectedRoute
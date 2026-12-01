import React from 'react'

const Dashboard = () => {
    const username=localStorage.getItem("username")
  return (
    <div>
        <h1>Welcome to dashboard Page</h1>
        <h1>User-{username}</h1>
    </div>
  )
}

export default Dashboard
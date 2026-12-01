import React from 'react'
import { BrowserRouter, Route,  Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Product from './Pages/Product'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import Header from './Pages/Header'
import PageNotFound from './Pages/PageNotFound'
import Form from './Pages/Form'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import ProtectedRoute from './Pages/ProtectedRoute'

const App = () => {
  return (
    <div>
   
   <BrowserRouter>
   <Header/>
      <Routes>
        {/* <Route path="/" element={<Home/>}/> */}
        <Route index element={<Home/>}/>
        <Route  path="/about" element={<About/>}/>
        <Route  path="/product" element={<Product/>}/>
        <Route  path="/blog" element={<Blog/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        </Route>
        {/* nested route */}
        <Route path="/contact" element={<Contact/>}>
        <Route path="info" element={<Info/>}/>
        <Route path="form" element={<Form/>}/>
        </Route>
        <Route path="*" element={<PageNotFound/>}/> 
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
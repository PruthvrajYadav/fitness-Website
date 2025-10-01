import { useEffect, useState } from 'react'
import './App.css'
import React, { Suspense } from "react";
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './screen/Home'
import About from './screen/About'
import Blog from './screen/Blog'
import Contact from './screen/Contact'
import AddBlog from './screen/AddBlog'
import Login from './screen/Login'
import Register from './screen/Register'
import ProtectedRoute from './middleware/ProtectedRoute'
import { useSelector } from 'react-redux'
// import { ClipLoader } from 'react-spinners'
import Hero from './Components/Hero'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Spinner from 'react-bootstrap/Spinner';
import SingleBlog from './screen/SingleBlog'
import Loader from './Components/Loader';
import RouteLoaderWrapper from './Components/RouteLoaderWrapper';
import About1 from './Components/About1';
import ScrollToHome from './Components/ScrollToHome';
import Pagenotfound from './Components/PageNotFound';

function App() {
  const [count, setCount] = useState(0)
  // const isLoading = useSelector(state => state.user.isLoading)

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 2000); // simulate loading
  }, []);


  return (
    <>
      <ToastContainer position="top-right" autoClose={3000}
      />

      <Navbar />
      {/* <Suspense fallback={<Loader />}> */}
      <RouteLoaderWrapper>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About1 />} />
          <Route path='/program' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/' element={<ProtectedRoute />} />
          <Route path='/blog/add-blog' element={<AddBlog />} />
          <Route path='/single-blog' element={<SingleBlog />} />
          <Route path='*' element={<Pagenotfound />} />

        </Routes >
      </RouteLoaderWrapper>

      <ScrollToHome />
      {/* </Suspense > */}
    </>
  )
}

export default App

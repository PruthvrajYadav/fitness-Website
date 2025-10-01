import React from "react";
import { Link, useNavigate } from "react-router-dom";
import video from '../assets/gym-video.mp4'
import DrawOutlineButton from "./DrawOutlineButton";

function Hero({ blogTitle, blogDescription }) {
  const navigate = useNavigate();

  return (
    <div className="hero-container">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="bg-video">
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay Content */}
      <header className="masthead d-flex h-100 align-items-center justify-content-center">
        <div className="text-center text-white">
          <h1 className=" text-uppercase">{blogTitle}</h1>
          <h2 className="text-white-50 mx-auto mt-2 mb-5">{blogDescription}</h2>
          <Link to='/program'>
            <DrawOutlineButton className="mt-3 text-white btn-lg bg-500-blue bt">
              My Course
            </DrawOutlineButton>
          </Link>
        </div>
      </header>
    </div>
  );
}

export default Hero;

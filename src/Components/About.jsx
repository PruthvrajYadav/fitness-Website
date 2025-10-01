import * as React from "react";
import * as ReactDOM from "react-dom/client";
import Footer from './Footer';
// import catImg from '../../public/img/cat1.png'
import catImg from '../assets/cat1.png'
import catImg2 from '../assets/cat2.png'
import cart from '../assets/team1.png'
import cart2 from '../assets/m2.jpg'
import about from '../assets/about.png'
import cart3 from '../assets/w2.jpg'
import body from '../assets/m4.jpg'
import body1 from '../assets/body1jpg.jpg'
import body4 from '../assets/body4.jpg'
import body3 from '../assets/body5.jpg'
import muscle from '../assets/muscle.jpg'
import muscle1 from '../assets/muscle1.jpg'
// import muscle1 from '../../public/img/muscle.jpg'
import Weight from '../assets/weight.jpg'
import Weight1 from '../assets//weight1.jpg'
import body2 from '../assets/body3.jpg'
import DrawOutlineButton from './DrawOutlineButton';
import ScrollToHome from "./ScrollToHome"
import GallerySection from "./Gallary";
import { Link } from "react-router-dom";


import AOS from 'aos';
import 'aos/dist/aos.css';  // Import AOS styles
import Layout from "../Layout/Layout";
function About() {

  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, []);
  return (

    <Layout title={"home page- Training Studio"}>
      <div className="container-fluid my-4" id="about" >
        <div className="row">



          <div className="col-md-6" data-aos="fade-up-right" data-aos-duration="800">
            <div
              className="trainer-card d-flex justify-content-center flex-column align-items-center"
              style={{
                backgroundImage: `url(${catImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                width: "100%",
                height: "70vh"
              }}
            >
              <h1 className="text-white">Personal Trainer</h1>
              <p className="text-white">
                You’ll look at graphs and charts in Task One, <br />
                how to approach the task and the language needed for a successful answer.
              </p>
              <Link to="/program">
                <DrawOutlineButton className="mt-3 text-white btn-lg bg-500-blue bt">
                  View Course

                </DrawOutlineButton>
                {/* <button> <span>Button</span>
                </button> */}
              </Link>
            </div>
          </div>


          {/* <div className="col-md-2">
          </div> */}
          <div className="col-md-6" data-aos="fade-up-left" data-aos-duration="800">
            <div
              className="trainer-card d-flex justify-content-center flex-column align-items-center"
              style={{
                backgroundImage: `url(${catImg2})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                width: "100%",
                height: "70vh"
              }}
            >
              <h1 className="text-white">Group Trainer</h1>
              <p className="text-white">
                You’ll look at graphs and charts in Task One, <br />
                how to approach the task and the language needed for a successful answer.
              </p>
              <Link to="/program">
                <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                  View Course
                </DrawOutlineButton>
              </Link>
            </div>
          </div>
          {/* <div className="col-md-1"></div> */}

        </div>
      </div>

      <div className="middle" data-aos="zoom-in" data-aos-duration="800">
        <div className="row">
          <div className="col-md-12"  >
            <h1 className="text-center glassy-text ">
              WHAT I OFFER
            </h1>

          </div>
        </div>
      </div>


      <div className="container my-5">
        <div className="row g-4">
          {/* Card 1 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-duration="800">
            <div
              className="d-flex justify-content-center align-items-center text-center card-box"
              style={{
                backgroundImage: `url(${cart})`,
              }}
            >
              <div className="overlay"></div>
              <div className="content text-white">
                <h1 className="fw-bold">BODY BUILDING</h1>
                <p>
                  You’ll look at graphs and charts in Task One, <br /> how to
                  approach the task.
                </p>
                <Link to="/program">

                  <DrawOutlineButton className="bt btn-lg">My Course</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-duration="800">
            <div
              className="d-flex justify-content-center align-items-center text-center card-box"
              style={{
                backgroundImage: `url(${cart2})`,
              }}
            >
              <div className="overlay"></div>
              <div className="content text-white">
                <h1 className="fw-bold">MUSCLE GAIN</h1>
                <p>
                  You’ll look at graphs and charts in Task One, <br /> how to
                  approach the task.
                </p>
                <Link to="/program">
                  <DrawOutlineButton className="btn-lg bt">My Course</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-duration="800">
            <div
              className="d-flex justify-content-center align-items-center text-center card-box"
              style={{
                backgroundImage: `url(${cart3})`,
              }}
            >
              <div className="overlay"></div>
              <div className="content text-white">
                <h1 className="fw-bold">WEIGHT LOSS</h1>
                <p>
                  You’ll look at graphs and charts in Task One, <br /> how to
                  approach the task.
                </p>
                <Link to="/program">

                  <DrawOutlineButton className="btn-lg bt">My Course</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="container my-5">
        <div className="row g-4">
          {/* Carousel 1 */}
          <div className="col-md-4" data-aos="fade-right" data-aos-duration="800">
            <div className="carousel-box shadow-sm rounded-4 overflow-hidden">
              <div
                id="carouselExampleAutoplaying"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="3000"
              >
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src={body3} className="d-block w-100" alt="First Slide" />
                  </div>
                  <div className="carousel-item">
                    <img src={body} className="d-block w-100" alt="Second Slide" />
                  </div>
                  <div className="carousel-item">
                    <img src={body4} className="d-block w-100" alt="Third Slide" />
                  </div>
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleAutoplaying"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleAutoplaying"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>

          {/* Carousel 2 */}
          <div className="col-md-4" data-aos="fade-left" data-aos-duration="800">
            <div className="carousel-box shadow-sm rounded-4 overflow-hidden">
              <div
                id="carouselExampleRide"
                className="carousel slide"
                data-bs-ride="true"
              >
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src={cart2} className="d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src={muscle} className="d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src={muscle1} className="d-block w-100" alt="..." />
                  </div>
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleRide"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleRide"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>

          {/* Carousel 3 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-duration="800">
            <div className="carousel-box shadow-sm rounded-4 overflow-hidden">
              <div
                id="carouselExampleInterval"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  <div className="carousel-item active" data-bs-interval={10000}>
                    <img src={Weight} className="d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item" data-bs-interval={2000}>
                    <img src={Weight1} className="d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src={cart3} className="d-block w-100" alt="..." />
                  </div>
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleInterval"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleInterval"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* <div className="middle">
        <div className="row">
          <div className="col-md-12"  >

          </div>
        </div>
      </div> */}

      <div id="pricing" className="container text-center my-5">

        <div className="price my-4">
          <div className="row">
            <div className="col-md-12" data-aos="fade-up" data-aos-duration="800">
              {/* <h1 className="text-center fw-bold" style={{ fontSize: "28px", color: "white" }}></h1> */}
              <h5 className="text-center glassy-text">
                PRICE
              </h5>
              <p className="text-center text-muted">Choose the best plan that fits your fitness goals</p>
            </div>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-3">
          {/* Basic Plan */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="800">
            <div className="card card-dark h-100 shadow-sm">
              <div className="card-header text-center border-0 bg-dark text-white">
                <h4>Basic Plan</h4>
              </div>
              <div className="card-body text-center">
                <i className="fa-solid fa-dumbbell p-2 fs-1 icon" />
                <h2 className="my-3">$19 <small className="text-muted">/ month</small></h2>
                <ul className="list-unstyled mt-3 mb-4 text-start d-flex justify-content-center align-items-center flex-column">
                  <li><i className="fas fa-check p-2 text-success" /> Access to gym floor</li>
                  <li><i className="fas fa-check p-2 text-success" /> Standard equipment</li>
                  <li><i className="fas fa-check p-2 text-success" /> Locker & shower facility</li>
                  <li><i className="fas fa-xmark p-2 text-danger" /> No personal trainer</li>
                </ul>
                <Link to="/program">
                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">Buy Now</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>

          {/* Standard Plan */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="800">
            <div className="card h-100 shadow-lg border-primary">
              <div className="card-header text-center text-white bg-primary">
                <h4>Standard Plan</h4>
              </div>
              <div className="card-body text-center">
                <i className="fa-solid fa-person-running p-2 icon fs-1" />
                <h2 className="my-3">$39 <small className="text-muted">/ month</small></h2>
                <ul className="list-unstyled mt-3 mb-4 text-start d-flex justify-content-center align-items-center flex-column">
                  <li><i className="fas fa-check p-2 text-success" /> Full gym access</li>
                  <li><i className="fas fa-check p-2 text-success" /> Group fitness classes</li>
                  <li><i className="fas fa-check p-2 text-success" /> 2 Personal training sessions</li>
                  <li><i className="fas fa-check p-2 text-success" /> Nutrition consultation</li>
                </ul>
                <Link to="/program">

                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">Buy Now</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="800">
            <div className="card h-100 shadow-sm">
              <div className="card-header bg-dark text-white text-center">
                <h4>Premium Plan</h4>
              </div>
              <div className="card-body text-center">
                <i className="fa-solid fa-crown p-2 icon fs-1" />
                <h2 className="my-3">$59 <small className="text-muted">/ month</small></h2>
                <ul className="list-unstyled mt-3 mb-4 text-start d-flex justify-content-center align-items-center flex-column">
                  <li><i className="fas fa-check p-2 text-success" /> Unlimited gym access</li>
                  <li><i className="fas fa-check p-2 text-success" /> All group & yoga classes</li>
                  <li><i className="fas fa-check p-2 text-success" /> Dedicated personal trainer</li>
                  <li><i className="fas fa-check p-2 text-success" /> Personalized diet plan</li>
                  <li><i className="fas fa-check p-2 text-success" /> Priority support & premium locker</li>
                </ul>
                <Link to="/program">

                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">Buy Now</DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="about-section py-5">
        <div className="container">
          <div className="row align-items-center">

            {/* Left side image */}
            <div className="col-md-6 mb-4 mb-md-0" data-aos="fade-right" data-aos-duration="800">
              <img
                src={about}
                className="img-fluid rounded shadow-lg"
                alt="About Fitness"
              />
            </div>

            {/* Right side content */}
            <div className="col-md-6 text-center text-md-start" data-aos="fade-left" data-aos-duration="800">
              <h1 className="fw-bold text-primary mb-3">About Me</h1>
              <p className="text-muted">
                You’ll look at graphs and charts in Task One, how to approach the
                task and the language needed for a successful answer. You’ll
                examine Task Two questions and learn how to plan, write and check
                academic essays.
              </p>
              <p className="text-muted">
                Task One, how to approach the task and the language needed for a
                successful answer. You’ll examine Task Two questions and learn how
                to plan, write and check academic essays.
              </p>
              <DrawOutlineButton className="mt-3 text-white btn-lg  px-4 py-2 rounded-2 shadow">
                Buy Now
              </DrawOutlineButton>
            </div>

          </div>
        </div>
      </section>

      <section className="home-blog-area py-5 bg-dark text-white">
        <div className="container">
          {/* Section Title */}
          <div className="row justify-content-center">
            <div className="col-lg-7 col-md-9 col-sm-10" data-aos="zoom-in" data-aos-duration="800">
              <div className="section-tittle text-center mb-5">
                <h2 className="fw-bold text-uppercase">From Blog</h2>
              </div>
            </div>
          </div>

          {/* Blog Cards */}
          <div className="row">
            <div className="col-xl-6 col-lg-6 col-md-6 mb-4" data-aos="zoom-in" data-aos-duration="800">
              <div className="home-blog-single shadow-lg rounded overflow-hidden">
                <div className="blog-img-cap">
                  <div className="blog-img">
                    <img
                      // src="/assetst/muscle1.jpg"
                      src={muscle1}
                      alt="blog"
                      className="img-fluid"
                    />
                  </div>
                  <div className="blog-cap p-3">
                    <span className="badge bg-danger mb-2">Gym & Fitness</span>
                    <h3>
                      <a href="blog_details.html">
                        Your Antibiotic One Day To 10 Day Options
                      </a>
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-6 col-lg-6 col-md-6 mb-4">
              <div className="home-blog-single shadow-lg rounded overflow-hidden">
                <div className="blog-img-cap">
                  <div className="blog-img">
                    <img
                      src={muscle}
                      alt="blog"
                      className="img-fluid"
                    />
                  </div>
                  <div className="blog-cap p-3">
                    <span className="badge bg-danger mb-2">Gym & Fitness</span>
                    <h3>
                      <a href="blog_details.html">
                        The Best Post-Workout Recovery Tips
                      </a>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      <div className="middle">
        <div className="row">
          <div className="col-md-12" data-aos="fade-up" data-aos-duration="800">
            <h5 className="text-center d-flex justify-content-center align-items-center glassy-text ">
              photo
            </h5>
          </div>
        </div>
      </div>

      <div className="gallary">
        <div className="row">
          <div className="col-md-12">
            <GallerySection />

            {/* <div className="gallery-section gallery-page">
              <div className="gallery">
                <div className="grid-sizer" />
                <div className="gs-item grid-wide set-bg" data-setbg="img/team-1.jpg">
                  <a href="img/gallery/gallery-1.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-2.jpg">
                  <a href="img/gallery/gallery-2.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-3.jpg">
                  <a href="img/gallery/gallery-3.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-4.jpg">
                  <a href="img /gallery/gallery-4.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-5.jpg">
                  <a href="img /gallery/gallery-5.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item grid-wide set-bg" data-setbg="img/team-2.jpg">
                  <a href="img/gallery/gallery-6.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item grid-wide set-bg" data-setbg="img/team-2.jpg">
                  <a href="img /gallery/gallery-7.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-2.jpg">
                  <a href="img/gallery/gallery-8.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
                <div className="gs-item set-bg" data-setbg="img/team-2.jpg">
                  <a href="img/gallery/gallery-9.jpg" className="thumb-icon image-popup"><i className="fa fa-picture-o" /></a>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>


      <div className="address bg-dark py-5">
        <div className="container">
          <div className="row text-center text-md-start">

            {/* Location */}
            <div className="col-md-4 d-flex flex-column align-items-center mb-4">
              <i className="fas fa-map-marker-alt text-primary mb-3" style={{ fontSize: "50px" }}></i>
              <h4 className="text-white">Location</h4>
              <p className="text-white-50 mb-0">
                123 Training Studio <br />
                sangli, Maharashtra, India
              </p>
            </div>

            {/* Phone */}
            <div className="col-md-4 d-flex flex-column align-items-center mb-4">
              <i className="fas fa-phone text-success mb-3" style={{ fontSize: "45px" }}></i>
              <h4 className="text-white">Phone</h4>
              <p className="text-white-50 mb-0">
                +91 98765 43210 <br />
                +91 91234 56789
              </p>
            </div>

            {/* Email */}
            <div className="col-md-4 d-flex flex-column align-items-center mb-4">
              <i className="fas fa-envelope text-danger mb-3" style={{ fontSize: "40px" }}></i>
              <h4 className="text-white">Email</h4>
              <p className="text-white-50 mb-0">
                sagar@gmail.com <br />
                sam@gmail.com
              </p>
            </div>

          </div>
        </div>
      </div>
      <Footer />
      <ScrollToHome />
      {/* <script src="../schedule.js"></script> */}
      <script>
        AOS.init();
      </script>
    </Layout >
  );
}

export default About;

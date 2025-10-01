
import React, { useEffect } from 'react';
import Footer from '../Components/Footer';
// import cart from '../../public/img/team1.png'
import cart from '../assets/team1.png'
import cart2 from '../assets/m2.jpg'
import cart3 from '../assets/w2.jpg'
import DrawOutlineButton from '../Components/DrawOutlineButton';
// import body2 from '../../public/img/body3.jpg'
import catImg from '../assets/cat1.png'
import catImg2 from '../assets/cat2.png'
import TeamSection from '../Components/TeamSection';
import Schedule from '../Components/schedule';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from '../Layout/Layout';


function About() {
  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, []);
  return (
    // <div id="about" className="container">
    //   <p className="text-center my-4" data-aos="fade-up" data-aos-duration="4000">About us</p>
    //   <h1 className="text-center my-5" data-aos="fade-up" data-aos-duration="4000">
    //     Learn More <span className="text-danger"> About Us</span>
    //   </h1>
    //   <div className="row">
    //     <div className="col-md-6" data-aos="fade-right" data-aos-duration="4000">
    //       <img src="https://bootstrapmade.com/demo/templates/Yummy/assets/img/about.jpg" className="img-fluid small" alt="About Us" />
    //       <div className="my-5 text-center dibox">
    //         <h2>Book a Table</h2>
    //         <h2>+1 5589 55488 55</h2>
    //       </div>
    //     </div>

    //     <div className="col-md-1 my-5"></div>

    //     <div className="col-md-5" data-aos="fade-up" data-aos-duration="4000">
    //       <div>
    //         <p className="my-2">
    //           Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    //         </p>
    //         <ul className="list-unstyled">
    //           <div className="d-flex my-2">
    //             <i className="fa-solid fa-check text-white m-2"></i>
    //             <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
    //           </div>
    //           <div className="d-flex my-2">
    //             <i className="fa-solid fa-check text-white m-2"></i>
    //             <li>Duis aute irure dolor in reprehenderit in voluptate velit.</li>
    //           </div>
    //           <div className="d-flex my-2">
    //             <i className="fa-solid fa-check text-white m-2"></i>
    //             <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.</li>
    //           </div>
    //         </ul>
    //         <p className="mx-2">
    //           Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
    //         </p>
    //       </div>

    //       <div className="img-info" data-aos="zoom-out" data-aos-duration="4000">
    //         <div id="img">
    //           <img src="https://bootstrapmade.com/demo/templates/Yummy/assets/img/about-2.jpg" alt="Background Image" />
    //           <div id="video-container">
    //             <iframe
    //               id="video"
    //               src="https://www.youtube.com/embed/nzNQ5lTmg1Q?autoplay=0&mute=1&loop=1"
    //               frameBorder="0"
    //               allow="autoplay; encrypted-media"
    //               allowFullScreen
    //               title="About Us Video"
    //             ></iframe>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   <Footer/>
    // </div>

    <Layout title={"Program -Training Studio"}>
      <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
        <div className="row">
          <div className="col-md-12">
            <h1
              className="  glassy-text"
              style={{ fontSize: "50px", textAlign: "center" }}
            >
              Courses
            </h1>
          </div>
        </div>
      </div>

      <div className="middle" data-aos="fade-up" data-aos-duration="800">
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
          <div className="col-md-4" data-aos="fade-right" data-aos-duration="800">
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
                <Link to='/program'>
                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                    View Course
                  </DrawOutlineButton>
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
                <Link to='/program'>
                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                    View Course
                  </DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4" data-aos="fade-up-left" data-aos-duration="800">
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
                <Link to='/program'>
                  <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                    my Course
                  </DrawOutlineButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="container-fluid my-4" id="about" >
        <div className="row">



          <div className="col-md-6" data-aos="zoom-in" data-aos-duration="800">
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
              <Link to='/program'>
                <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                  View Course
                </DrawOutlineButton>
              </Link>
            </div>
          </div>


          {/* <div className="col-md-2">
          </div> */}
          <div className="col-md-6" data-aos="zoom-n" data-aos-duration="800">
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
              <h1 className="text-white">Personal Trainer</h1>
              <p className="text-white">
                You’ll look at graphs and charts in Task One, <br />
                how to approach the task and the language needed for a successful answer.
              </p>
              <Link to='/program'>
                <DrawOutlineButton className="mt-3 bt text-white btn-lg bg-500-blue">
                  View Course
                </DrawOutlineButton>
              </Link>
            </div>
          </div>
          {/* <div className="col-md-1"></div> */}

        </div>
      </div>



      <TeamSection />


      <Schedule />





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
      <script>
        AOS.init();
      </script>

    </ Layout>
  );
}

export default About;

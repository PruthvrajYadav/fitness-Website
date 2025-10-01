import React, { useEffect } from 'react'
import DrawOutlineButton from './DrawOutlineButton'
import cart3 from '../assets/w2.jpg'
import cart from '../assets/team1.png'
import cart2 from '../assets/m2.jpg'
import about from '../assets/about.png'
import Footer from './Footer'
import { Link } from 'react-router-dom'
import ScrollToHome from './ScrollToHome'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from '../Layout/Layout'


function About1() {
    React.useEffect(() => {
        AOS.init({
            duration: 5000,   // animation duration in ms
            once: true,       // whether animation happens only once
        });
    }, [])
    return (
        <Layout id='ab' title={"About Page-Training Studio"}>
            <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
                <div className="row">
                    <div className="col-md-12">
                        <h1
                            className="glassy-text"
                            style={{ fontSize: "50px", textAlign: "center" }}
                        >
                            About Me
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
                                    <DrawOutlineButton className="mt-3 text-white btn-lg  px-4 py-2 rounded-2 shadow">
                                        My Course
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
                                    <DrawOutlineButton className="mt-3 text-white btn-lg  px-4 py-2 rounded-2 shadow">
                                        My Course
                                    </DrawOutlineButton>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-md-4" data-aos="fade-left" data-aos-duration="800">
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
                                    <DrawOutlineButton className="mt-3 text-white btn-lg  px-4 py-2 rounded-2 shadow">
                                        My Course
                                    </DrawOutlineButton>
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
                            <Link to='/program'>
                                <DrawOutlineButton className="mt-3 text-white btn-lg  px-4 py-2 rounded-2 shadow">
                                    My Course
                                </DrawOutlineButton>
                            </Link>
                        </div>

                    </div>
                </div>
            </section >
            <div className="address bg-dark py-5">
                <div className="container">
                    <div className="row text-center text-md-start">

                        {/* Location */}
                        <div className="col-md-4 d-flex flex-column align-items-center mb-4">
                            <i className="fas fa-map-marker-alt text-primary mb-3" style={{ fontSize: "50px" }}></i>
                            <h4 className="text-white">Location</h4>
                            <p className="text-white-50 mb-0">
                                123 Fitness studio <br />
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
            <ScrollToHome targetId="about" />
            <script>
                AOS.init();
            </script>
        </Layout >
    )
}

export default About1
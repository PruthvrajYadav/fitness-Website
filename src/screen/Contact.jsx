import React, { useState } from "react";
import Footer from "../Components/Footer";
import { IoCallSharp } from "react-icons/io5";
import { FaAddressCard } from "react-icons/fa";
import { MdAccessTime, MdOutlineEmail } from "react-icons/md";
import emailjs from "emailjs-com";
import { toast } from "react-toastify";
import DrawOutlineButton from "../Components/DrawOutlineButton";
import ScrollToHome from "../Components/ScrollToHome";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from "../Layout/Layout";



const Contact = () => {
  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, [])
  const [formData, setFormData] = useState({
    message: "",
    name: "",
    email: "",
    subject: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_27umxcq",   // replace with EmailJS service ID
        "template_6q34fmn",  // replace with EmailJS template ID
        formData,
        "0gMst0gUnAhzLTc65"    // replace with EmailJS public key
      )
      .then(
        (result) => {
          toast.success("Message sent successfully!");
          console.log(result.text);
          setFormData({ message: "", name: "", email: "", subject: "" });
        },
        (error) => {
          toast.error("❌ Failed to send message. Try again later.");
          console.log(error.text);
        }
      );
  };
  return (
    <Layout title={"Contact Page-Training Studio"}>
      <div>
        <ScrollToHome />
        {/* Contact Heading */}
        <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
          <div className="row">
            <div className="col-md-12">
              <h1
                className="glassy-text"
                style={{ fontSize: "50px", textAlign: "center" }}
              >
                Contact Me
              </h1>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map my-5">
          <div className="row">
            <div className="col-md-2 my-5"></div>

            <div className="col-md-8" data-aos="zoom-out" data-aos-duration="800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61094.96076262094!2d74.542900256117!3d16.854360335878376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc10c8187f060eb%3A0x37911f53cdc1ddb3!2sSangli%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1719769306342!5m2!1sen!2sin"
                width="100%"
                height="500px"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map Location"
              ></iframe>
            </div>

            <div className="col-md-2"></div>
          </div>

          {/* Contact Form & Info */}
          <div className="getTouch my-5">
            <div className="row">
              <div className="col-md-2"></div>

              {/* Contact Form */}
              <div className="col-md-4 text-white contact-form">
                <h2 className="mb-4">Get In Touch</h2>
                <form onSubmit={handleSubmit}>
                  <label htmlFor="msg" className="form-label">Message :</label>
                  <textarea
                    rows="5"
                    id="msg"
                    name="message"
                    placeholder="Write here something..."
                    className="form-control"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />

                  <label htmlFor="msg1" className="form-label">Name :</label>
                  <input
                    type="text"
                    id="msg1"
                    name="name"
                    placeholder="Enter your name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <label htmlFor="msg2" className="form-label">Email :</label>
                  <input
                    type="email"
                    id="msg2"
                    name="email"
                    placeholder="Enter your email address"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <label htmlFor="msg3" className="form-label">Subject :</label>
                  <input
                    type="text"
                    id="msg3"
                    name="subject"
                    placeholder="Enter your subject"
                    className="form-control"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />

                  <DrawOutlineButton className="mt-3 text-white btn-lg bg-500-blue w-100">
                    Submit
                  </DrawOutlineButton>
                </form>
              </div>

              <div className="col-md-1 my-5"></div>

              {/* Contact Info */}
              {/* <div className="col-md-3 text-white d-flex justify-content-center flex-column gap-4">
                <div className="d-flex   align-items-center">
                  <i className="fa-solid fa-house  fs-1 icon black"></i>
                  <div>
                    <b>Sangli, Maharashtra.</b>
                    <br />
                    Kupwad, CA 91770
                  </div>
                </div>

                <div className="d-flex   align-items-center">
                  <i className="fa-solid fa-phone  fs-1 icon"></i>
                  <div>
                    <b>+91 9370894134</b>
                    <br />
                    +91 8625946427
                  </div>
                </div>

                <div className="d-flex  align-items-center">
                  <i className="fa-solid fa-envelope p-2 fs-1 icon"></i>
                  <div>
                    <b>pruthvi@gmail.com</b>
                    <br />
                    contact@pruthvi.com
                  </div>
                </div>
              </div> */}
              <div className="col-md-3 text-white d-flex flex-column gap-4 contact-info my-5">
                {/* Location */}
                <div className="d-flex align-items-center gap-3 contact-item">
                  <i className="fa-solid fa-house fs-1 icon text-primary"></i>
                  <div>
                    <b>Sangli, Maharashtra</b>
                    <br />
                    Kupwad, CA 91770
                  </div>
                </div>

                {/* Phone */}
                <div className="d-flex align-items-center gap-3 contact-item">
                  <i className="fa-solid fa-phone fs-1 icon text-success"></i>
                  <div>
                    <b>+91 9370894134</b>
                    <br />
                    +91 8625946427
                  </div>
                </div>

                {/* Email */}
                <div className="d-flex align-items-center gap-3 contact-item">
                  <i className="fa-solid fa-envelope fs-1 icon text-danger"></i>
                  <div>
                    <b>pruthvi@gmail.com</b>
                    <br />
                    contact@pruthvi.com
                  </div>
                </div>
              </div>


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
        <script>
          AOS.init();
        </script>
      </div>
    </Layout>
  );
}

export default Contact;

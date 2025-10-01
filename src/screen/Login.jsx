import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../Slice/userSlice";
import Footer from "../Components/Footer";
import { toast } from "react-toastify";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from "../Layout/Layout";

function Login() {


  const [user, setUser] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(login(user)).then((result) => {
      console.log("Dispatched Login Result:", result);

      if (result.type === "user/login/fulfilled") {
        toast.success("Login successful 🎉");
        navigate("/blog/add-blog");
      } else {
        toast.error(result.payload || "Invalid email or password");
      }
    });

    // cls();
  }

  // function cls() {
  //   setUser({ email: "", password: "" });
  // }

  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, [])
  return (
    <Layout className="login-page" title={"login Page-Training Studio"} >
      {/* Hero Section */}
      <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
        <div className="row">
          <div className="col-md-12">
            <h1
              className="glassy-text"
              style={{ fontSize: "50px", textAlign: "center" }}
            >
              Login
            </h1>
          </div>
        </div>
      </div>
      <div
        className="hero-section d-flex justify-content-center align-items-center" data-aos="fade-up" data-aos-duration="800"
      // style={{
      //   backgroundImage: "url('/img/body.jpg')",
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   minHeight: "60vh",
      // }}
      >
        <h1
          className="text-white fw-bold"
          style={{ fontSize: "65px", textShadow: "3px 3px 10px rgba(0,0,0,0.8)" }}
        >
          Welcome Back
        </h1>
      </div>

      {/* Login Form */}
      <div className="container my-5" data-aos="fade-up" data-aos-duration="800">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div
              className="card shadow-lg p-4"
              style={{
                background: "rgba(0,0,0,0.7)",
                borderRadius: "20px",
                color: "white",
              }}
            >
              <h2 className="text-center mb-4">Login to Continue</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  className="form-control my-3 p-3"
                  value={user.email}
                  required
                />
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  placeholder="Enter your Password"
                  className="form-control my-3 p-3"
                  value={user.password}
                  required
                />
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-bold"
                  style={{ borderRadius: "10px", fontSize: "18px" }}
                >
                  Login
                </button>
              </form>

              <div className="text-center mt-3">
                <p className="text-white-50">
                  Don’t have an account?{" "}
                  <a href="/register" className="text-info fw-bold">
                    Register
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Motivation Section */}
      <div className="container my-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4" data-aos="fade-right" data-aos-duration="800">
            <img
              src="/assets/strength.jpg"
              alt="Strength"
              className="mb-3"
              style={{ width: "100%" }}
            />
            <h3 className="text-white">Boost Your Energy</h3>
            <p className="text-white-50">
              Login and track your workout progress anytime.
            </p>
          </div>
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="800">
            <img
              src="/assets/stay.jpg"
              alt="Cardio"
              className="mb-3"
              style={{ width: "100%" }}
            />
            <h3 className="text-white">Stay Motivated</h3>
            <p className="text-white-50">
              Access exclusive programs after logging in.
            </p>
          </div>
          <div className="col-md-4 mb-4" data-aos="fade-left" data-aos-duration="800">
            <img
              src="/assets/eat.jpg"
              alt="Nutrition"
              className="mb-3"
              style={{ width: "100%" }}
            />
            <h3 className="text-white">Eat Right</h3>
            <p className="text-white-50">
              Unlock diet plans and health tips once logged in.
            </p>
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
    </Layout>
  );
}

export default Login;

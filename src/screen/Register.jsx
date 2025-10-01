import React, { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { register } from "../Slice/userSlice";
import Footer from "../Components/Footer";
import { toast } from "react-toastify";

// If image is inside "src/assets"
import heroImg from "../assets/stay.jpg";
import dumbbellImg from "../assets/strength.jpg";
import cardioImg from "../assets/stimana.jpg";
import nutritionImg from "../assets/stay.jpg";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from "../Layout/Layout";

function Register() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [confirmPassword, setConfirmPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector((state) => state.user.isLoading);
  const errorMessage = useSelector((state) => state.user.errorMessage);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleConfirmPasswordChange(e) {
    setConfirmPassword(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (user.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (!/[!@#$%*<>(),."]/.test(user.password)) {
      toast.error("Password must contain at least one special character");
      return;
    }

    if (confirmPassword && confirmPassword === user.password) {
      dispatch(register(user)).then((res) => {
        if (res.type === "user/register/fulfilled") {
          toast.success("Registration successful 🎉");
          navigate("/login");
        } else {
          toast.error(res.payload || "Registration failed");
        }
      });
    } else {
      toast.error("Passwords do not match!");
    }

    cls();
  }

  function cls() {
    setUser({ name: "", email: "", password: "" });
    setConfirmPassword("");
  }
  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, [])

  return (
    <Layout title={"Register Page-Training Studio"} className="register-page bg-dark text-white" id="register">
      {/* Hero Section */}
      <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
        <div className="row">
          <div className="col-md-12" >
            <h1
              className="glassy-text"
              style={{ fontSize: "45px", textAlign: "center" }}
            >
              Register
            </h1>
          </div>
        </div>
      </div>
      <div id="register"
        className="con hero-section d-flex justify-content-center align-items-center text-center"
        // style={{
        //   backgroundImage: `url(${heroImg})`,
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   minHeight: "60vh",
        // }}
        data-aos="fade-up" data-aos-duration="800" >
        <h1
          className=" px-2 glassy-text"
        // style={{
        //   fontSize: "70px",
        //   textShadow: "3px 3px 10px rgba(0,0,0,0.8)",
        // }}
        >
          Join GymFit Today
        </h1>
      </div>

      {/* Loader */}
      <div className="d-flex justify-content-center my-3 ">
        {isLoading && <ClipLoader size={100} loading={isLoading} color="white" />}
      </div>

      {errorMessage && (
        <h5 className="text-danger text-center fw-bold">{errorMessage}</h5>
      )}

      {/* Register Form */}
      <div className="container my-5" data-aos="fade-up" data-aos-duration="800">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div
              className="card shadow-lg p-4"
              style={{
                background: "rgba(0,0,0,0.85)",
                borderRadius: "20px",
                color: "white",
              }}
            >
              <h2 className="text-center mb-4">Create Your Account</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Enter your name"
                  onChange={handleChange}
                  name="name"
                  className="form-control my-3 p-3"
                  value={user.name}
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  name="email"
                  className="form-control my-3 p-3"
                  value={user.email}
                />
                <input
                  type="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  name="password"
                  className="form-control my-3 p-3"
                  value={user.password}
                />
                <input
                  type="password"
                  placeholder="Confirm your password"
                  onChange={handleConfirmPasswordChange}
                  className="form-control my-3 p-3"
                  value={confirmPassword}
                />
                <button
                  type="submit"
                  className="btn btn-primary text-dark w-100 py-2 fw-bold"
                  style={{ borderRadius: "10px", fontSize: "18px" }}
                >
                  Register
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Motivation Section */}
      <div className="container my-5 con">
        <div className="row text-center">
          <div className="col-md-4 mb-4" data-aos="fade-right" data-aos-duration="800">
            <img
              src={dumbbellImg}
              alt="Strength"
              className="img-fluid rounded shadow"
            />
            <h3 className="mt-3">Build Strength</h3>
            <p className="text-white-50">
              Access top equipment and boost your endurance.
            </p>
          </div>
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="800">
            <img
              src={cardioImg}
              alt="Cardio"
              className="img-fluid rounded shadow"
            />
            <h3 className="mt-3">Improve Stamina</h3>
            <p className="text-white-50">
              Join cardio programs tailored for all levels.
            </p>
          </div>
          <div className="col-md-4 mb-4" data-aos="fade-left" data-aos-duration="800">
            <img
              src={nutritionImg}
              alt="Nutrition"
              className="img-fluid rounded shadow"
            />
            <h3 className="mt-3">Stay Healthy</h3>
            <p className="text-white-50">
              Get nutrition tips to support your fitness journey.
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

export default Register;
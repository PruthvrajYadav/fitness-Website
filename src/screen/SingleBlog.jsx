import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import Footer from '../Components/Footer';
import "../styles/SingleBlog.css"; // We'll create custom styles
import Layout from '../Layout/Layout';

function SingleBlog() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoading = useSelector(state => state.user.isLoading);

  const { title, content, img } = location.state || {
    title: "No Title",
    content: "No content available",
    img: "/img/body.jpg" // default image
  };

  function navigateBack() {
    navigate('/blog');
  }

  return (
    <Layout title={"SingleBlog Page-Training Studio"}>
      {isLoading && (
        <div className="loader">
          <ClipLoader size={100} color='white' loading={isLoading} />
        </div>
      )}

      <div className="contact" id="contact">
        <div className="row">
          <div className="col-md-12">
            <h1
              className="glassy-text"
              style={{ fontSize: "50px", textAlign: "center" }}
            >
              Single Blog
            </h1>
          </div>
        </div>
      </div>
      <div className="container singleBlog my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card singleBlog-card shadow-lg">
              {/* Blog Image */}
              <img src={img} alt={title} className="card-img-top singleBlog-img" />

              <div className="card-body">
                <h2 className="card-title text-center mb-4">{title}</h2>
                <p className="card-text">{content}</p>
              </div>

              <div className="card-footer text-center">
                <button className='btn btn-dark my-2' onClick={navigateBack}>
                  &larr; Back to Blog
                </button>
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
                123 Fitness Street <br />
                Pune, Maharashtra, India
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
                support@gymfit.com <br />
                info@gymfit.com
              </p>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </Layout>
  );
}

export default SingleBlog;

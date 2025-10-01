import React from "react";
import "../styles/Blog.css";
import Sidebar from "../Components/Sidebar";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Layout from "../Layout/Layout";

function Blog() {
  React.useEffect(() => {
    AOS.init({
      duration: 5000,   // animation duration in ms
      once: true,       // whether animation happens only once
    });
  }, [])
  const navigate = useNavigate();
  const blogs = [
    {
      id: 1,
      img: "/assets/workout.jpg",
      title: "Top 5 Warm-Up Exercises Before Workout",
      desc: "A proper warm-up improves blood flow, increases flexibility, and reduces the risk of injury. Here are the best warm-ups every fitness enthusiast should try.",
      category: "Fitness, Health",
      comments: 5,
    },
    {
      id: 2,
      img: "/assets/body.jpg",
      title: "How to Build a Sustainable Diet Plan",
      desc: "Crash diets don’t work. Learn how to create a balanced, long-term nutrition plan that fuels your body and keeps you energized throughout the day.",
      category: "Nutrition, Lifestyle",
      comments: 8,
    },
    {
      id: 3,
      img: "/assets/homework.jpg",
      title: "10-Minute Home Workout Without Equipment",
      desc: "No gym? No problem! Here’s a quick bodyweight workout you can do anytime, anywhere, to stay fit and active.",
      category: "Workout, Home Fitness",
      comments: 3,
    },
    {
      id: 4,
      img: "/assets/rest.jpg",
      title: "The Importance of Rest and Recovery",
      desc: "Muscles grow while you rest, not while you train. Discover why recovery days are just as important as workout days.",
      category: "Health, Recovery",
      comments: 2,
    },
    // {
    //   id: 5,
    //   img: "/img/body.jpg",
    //   title: "Beginner’s Guide to Weight Training",
    //   desc: "Strength training builds muscle, boosts metabolism, and improves posture. This guide will help beginners start safely and effectively.",
    //   category: "Strength, Beginners",
    //   comments: 4,
    // },
  ];


  function goToSingleBlog(blog) {
    navigate("/single-blog", { state: { ...blog } });
  }

  function goToAddBlog() {
    navigate('./add-blog');

  }


  return (
    <Layout title={"Blog Page-Training Studio"}>
      {/* Contact Heading */}
      <div className="contact" id="contact" data-aos="fade-right" data-aos-duration="800">
        <div className="row">
          <div className="col-md-12">
            <h1
              className="glassy-text"
              style={{ fontSize: "50px", textAlign: "center" }}
            >
              Blog
            </h1>
          </div>
        </div>
      </div>
      < div className="container" >
        <div className="row">
          {/* Left Column */}
          <div className="col-lg-8 mt-2">
            {/* Add Blog Button and Title */}
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
              <h2>All Blogs</h2>
              <button
                className="btn btn-success  mt-2 mt-lg-0"
                onClick={goToAddBlog}
              >
                + Add Blog
              </button>
            </div>
          </div>
        </div>

        <section className="blog_area section-padding">
          <div className="container">
            <div className="row">
              {/* Left Content */}
              <div className="col-lg-8 mb-5 mb-lg-0" >
                <div className="blog_left_sidebar">
                  {blogs.map((blog) => (
                    <article className="blog_item" key={blog.id} data-aos="fade-right" data-aos-duration="800">
                      <div className="blog_item_img" >
                        <img
                          className="card-img rounded-0"
                          src={blog.img}
                          alt={blog.title}
                        />
                        <a href="#" className="blog_item_date">
                          <h3>15</h3>
                          <p>Jan</p>
                        </a>
                      </div>
                      <div className="blog_details">
                        <a className="d-inline-block" href="blog_details.html">
                          <h2 className="blog-head" style={{ color: "#2d2d2d" }}>
                            {blog.title}
                          </h2>
                        </a>
                        <p>{blog.desc}</p>
                        <ul className="blog-info-link">
                          <li>
                            <a href="#">
                              <i className="fa fa-user"></i> {blog.category}
                            </a>
                          </li>
                          <li>
                            <a href="#">
                              <i className="fa fa-comments"></i> {blog.comments} Comments
                            </a>
                          </li>
                        </ul>

                        <button
                          className="btn btn-dark mt-3"
                          onClick={() => goToSingleBlog(blog)}
                        >
                          Read More
                        </button>
                      </div>
                    </article>
                  ))}

                  {/* Pagination */}
                  <nav className="blog-pagination justify-content-center d-flex">
                    <ul className="pagination">
                      <li className="page-item">
                        <a href="#" className="page-link" aria-label="Previous">
                          <i className="ti-angle-left"></i>
                        </a>
                      </li>
                      <li className="page-item">
                        <a href="#" className="page-link">
                          1
                        </a>
                      </li>
                      <li className="page-item active">
                        <a href="#" className="page-link">
                          2
                        </a>
                      </li>
                      <li className="page-item">
                        <a href="#" className="page-link" aria-label="Next">
                          <i className="ti-angle-right"></i>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>

              {/* Sidebar Section */}
              <div className="col-lg-4" data-aos="fade-left" data-aos-duration="800">
                <div className="blog_right_sidebar">
                  {/* Existing sidebar (search, categories, newsletter) */}
                  <aside className="single_sidebar_widget search_widget">
                    <form>
                      <div className="form-group">
                        <div className="input-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Search Keyword"
                          />
                          <div className="input-group-append">
                            <button className="btns" type="button">
                              <i className="ti-search"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        className="button rounded-0 primary-bg text-white w-100 btn_1 boxed-btn"
                        type="submit"
                      >
                        Search
                      </button>
                    </form>
                  </aside>

                  <aside className="single_sidebar_widget post_category_widget">
                    <h4 className="widget_title" style={{ color: "#2d2d2d" }}>
                      Categories
                    </h4>
                    <ul className="list cat-list">
                      <li>
                        <a href="#" className="d-flex justify-content-between">
                          <p>Workouts</p>
                          <p>(12)</p>
                        </a>
                      </li>
                      <li>
                        <a href="#" className="d-flex justify-content-between">
                          <p>Nutrition</p>
                          <p>(8)</p>
                        </a>
                      </li>
                      <li>
                        <a href="#" className="d-flex justify-content-between">
                          <p>Recovery</p>
                          <p>(5)</p>
                        </a>
                      </li>
                      <li>
                        <a href="#" className="d-flex justify-content-between">
                          <p>Lifestyle</p>
                          <p>(9)</p>
                        </a>
                      </li>
                    </ul>
                  </aside>

                  <aside className="single_sidebar_widget newsletter_widget">
                    <h4 className="widget_title" style={{ color: "#2d2d2d" }}>
                      Newsletter
                    </h4>
                    <form>
                      <div className="form-group">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter email"
                          required
                        />
                      </div>
                      <button
                        className="button rounded-0 primary-bg text-white w-100 btn_1 boxed-btn"
                        type="submit"
                      >
                        Subscribe
                      </button>
                    </form>
                  </aside>

                  {/* 👉 Add Sidebar.js content here */}
                  <Sidebar />
                </div>
              </div>
            </div>
          </div>
        </section>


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
      <script>
        AOS.init();
      </script>
      <Footer />
    </Layout>
  );
}

export default Blog;

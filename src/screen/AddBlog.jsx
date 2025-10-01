import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { postBlog } from "../Slice/blogSlice";
import Footer from "../Components/Footer";
import "../styles/AddBlog.css";
import Layout from "../Layout/Layout";

function AddBlog() {
  const [blog, setBlog] = useState({ title: "", content: "", img: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleChange(e) {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const result = await dispatch(postBlog(blog));

      if (result.meta.requestStatus === "fulfilled") {
        toast.success("💪 Blog added successfully!");
        navigate("/blog");
      } else {
        toast.error("❌ Failed to add blog. Try again.");
      }
    } catch (err) {
      toast.error("⚠️ Something went wrong.");
    }
  }

  return (
    <Layout title={"Add Blog - Training Studio"}>
      {/* Hero */}
      <div className="contact" id="contact">
        <div className="row">
          <div className="col-md-12">
            <h1 className="blog-heading glassy-text">Add Blog</h1>
          </div>
        </div>
      </div>

      {/* Add Blog Form */}
      <div className="addBlogPage container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-sm-12">
            <div className="card shadow-lg p-4 addBlogCard">
              <h2 className="text-center mb-4">✍️ Add New Blog</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group mb-3">
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter the blog title"
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="form-group mb-3">
                  <textarea
                    name="content"
                    placeholder="Enter the blog content"
                    onChange={handleChange}
                    className="form-control"
                    rows="5"
                    required
                  ></textarea>
                </div>
                <div className="form-group mb-3">
                  <input
                    type="text"
                    name="img"
                    placeholder="Enter image URL"
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <button type="submit" id='btn' className="btn  btn-fitness w-100">
                  Add Blog
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        {blog.title && (
          <div className="row justify-content-center mt-5">
            <div className="col-lg-6 col-md-8 col-sm-12">
              <div className="blogPreview card shadow-lg">
                {blog.img && (
                  <img
                    src={blog.img}
                    alt="Preview"
                    className="blogPreview-img"
                  />
                )}
                <div className="p-3">
                  <h3 className="blogPreview-title">{blog.title}</h3>
                  <p className="blogPreview-content">{blog.content}</p>
                </div>
              </div>
            </div>
          </div>
        )}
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
    </Layout>
  );
}

export default AddBlog;

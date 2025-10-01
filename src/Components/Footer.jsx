import React from 'react'

function Footer() {

  return (
    <div>
      <footer className="footer bg-black small text-center text-white-50">
        <div className="container px-4 px-lg-5 p-2 ">

          Copyright &copy; Your Website 2025 All Right Reversed ||

        </div>

        <div className="social-media d-flex justify-content-center align-items-center">
          <a href="https://www.linkedin.com/in/pruthviraj-yadav-222303315?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"> <i className="fa-brands fa-twitter d-flex align-items-center icons1 "></i> </a>
          <a href="https://www.facebook.com/share/18VMyZDNFU/"> <i className="fa-brands fa-facebook  d-flex align-items-center  fs-4 icons1 "></i></a>
          <a href="https://www.instagram.com/pruthviraj_yadav002?igsh=bXZobjJpeGR1aXEy"> <i className="fa-brands fa-instagram fs-4  d-flex align-items-center   icons1 "></i></a>
          <a href="#"> <i className="fa-brands fa-linkedin fs-4  d-flex align-items-center  icons1"></i></a >
          <a href=""><i className="fa-brands fa-github fs-4   d-flex align-items-center icons1 "></i></a>
          {/* <button
            onClick={scrollToHome}
            className="btn btn-outline-light rounded-circle p-2"
            style={{ width: "45px", height: "45px" }}
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button> */}

        </div >
      </footer >

    </div >
  )
}

export default Footer
import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { logout } from '../Slice/userSlice'
import "../styles/main.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);

  const navRef = useRef();

  const toggleNavbar = () => {
    navRef.current.classList.toggle('active');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className=' ' >
      <div className="logo text-white"> Training Studio</div >
      <nav ref={navRef} className=''>
        <Link className="link text-white" to="/" onClick={toggleNavbar}>Home</Link>
        <Link className="link text-white" to="/about" onClick={toggleNavbar}>About</Link>
        <Link className="link text-white" to="/program" onClick={toggleNavbar}>Program</Link>
        <Link className="link text-white" to="/contact" onClick={toggleNavbar}>contact</Link>
        <Link className="link text-white" to="/blog" onClick={toggleNavbar}>Blog</Link>
        {!user.token ? (
          <>
            <button id="Btn">
              <Link className="link text-white" to="/login" onClick={toggleNavbar}>Login</Link>
            </button>

            <button id="Btn">

              <Link className="link text-white" to="/register" onClick={toggleNavbar}>Register</Link>
            </button>


          </>
        ) : (
          <>
            <Link className="link text-white" to="/blog/add-blog" onClick={toggleNavbar}>Add Blog</Link>
            <button id="Btn" className="btn btn-warning" onClick={handleLogout}>Logout</button>
          </>
        )}
        <button className="nav-btn nav-close-btn" onClick={toggleNavbar}>
          <FaTimes />
        </button>
      </nav>
      <button className="nav-btn nav-hamburger-btn" onClick={toggleNavbar}>
        <FaBars />
      </button>
    </header >
  );
}

export default Navbar;

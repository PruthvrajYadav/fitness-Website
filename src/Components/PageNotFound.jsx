import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/PageNotFound.css'
import Layout from '../Layout/Layout'
import Footer from './Footer'

const Pagenotfound = () => {
    return (
        // <Layout title={"Pagenotfound -Ecommerce App"}>
        <Layout className='pnf' title={" PageNotFound-Training Studio"}>


            <div className="contact" id="contact">
                <div className="row">
                    <div className="col-md-12 d-flex justify-content-center ">
                        <h5 className=" glassy-text">Oops!</h5>
                    </div>
                </div>
            </div>

            <div className="page">
                <div className="row">
                    <div className="col-mad-12 text-center">
                        <h1 className='pnf-title'>404</h1>
                        <h2 className='pnf-heading'>Oops! Page not Found</h2>
                        <Link to='/' className='pnf-btn'>Go Back</Link>
                    </div>
                </div>
            </div>
            <Footer />
        </Layout >
        // </Layout >
    )
}

export default Pagenotfound
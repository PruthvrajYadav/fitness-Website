import React from 'react'
// import Header from './Header'
// import Footer from './Footer'
import { Helmet } from "react-helmet";
// import { ToastContainer } from 'react-toastify';
// import { Toaster } from 'react-hot-toast';

const Layout = ({ children, description, keywords, author, title }) => {
    return (
        <div>
            <Helmet>
                <meta charSet="UTF-8" />
                <meta name="description" content={description} />
                <meta name="keywords" content={keywords} />
                <meta name="author" content={author} />
                <title>{title}</title>
            </Helmet>
            <main style={{ minHeight: '70vh' }}>
                {/* <Toaster /> */}
                {children}
            </main>
            {/* <Footer /> */}
        </div >
    )
}

export default Layout
import React from "react";
import DrawOutlineButton from "./DrawOutlineButton";

function ScrollToHome() {
    const scrollToHome = () => {
        const home = document.getElementById("hero"); // your Home section ID
        const contact = document.getElementById("contact"); // your Home section ID
        const ab = document.getElementById("about"); // your Home section ID
        if (home && ab && contact) {
            contact && ab && home.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className="position-fixed arrow bottom-0 end-0 m-3">

            <DrawOutlineButton
                onClick={scrollToHome}
                className="btn icon rounded-circle p-3 shadow"

                style={{ zIndex: 999 }}
            >
                <i className="fa-solid fa-arrow-up fs-4 text-white"></i>


            </DrawOutlineButton>
        </div >
    );
}

export default ScrollToHome;

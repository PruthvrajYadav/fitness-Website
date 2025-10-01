import React from "react";
import "../styles/DrawOutlineButton.css"; // Import CSS

const DrawOutlineButton = ({ children, className = "", ...rest }) => {
    return (
        <button
            {...rest}
            className={`draw-btn ${className}`}
        >
            <span className="draw-text">{children}</span>

            {/* Borders */}
            <span className="line top"></span>
            <span className="line right"></span>
            <span className="line bottom"></span>
            <span className="line left"></span>
        </button>
    );
};

export default DrawOutlineButton;

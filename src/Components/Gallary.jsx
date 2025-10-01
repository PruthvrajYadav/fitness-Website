import React from "react";

// Import your images
import img1 from "../assets/gallery/gallery-1.jpg";

import img2 from "../assets/gallery/gallery-2.jpg";
import img3 from "../assets/gallery/gallery-3.jpg";
import img4 from "../assets/gallery/gallery-4.jpg";
import img5 from "../assets/gallery/gallery-8.jpg";
import img6 from "../assets/gallery/gallery-6.jpg";
import img7 from "../assets/gallery/gallery-7.jpg";
import img8 from "../assets/gallery/gallery-5.jpg";

const GallerySection = () => {
    const galleryItems = [
        { img: img1, popup: img1 },
        { img: img2, popup: img2 },
        { img: img3, popup: img3 },
        { img: img4, popup: img4 },
        { img: img5, popup: img5 },
        { img: img6, popup: img6 },
        { img: img7, popup: img7 },
        { img: img8, popup: img8 },


    ];

    return (
        <div className="gallery-section gallery-page py-5">
            <div className="container">
                <div className="gallery-grid">
                    {galleryItems.map((item, i) => (
                        <div key={i} className="gallery-item">
                            {/* Thumbnail links to full image modal */}
                            <a href={`#img${i}`}>
                                <img
                                    src={item.img}
                                    alt={`gallery-${i}`}
                                    className="gallery-img"
                                />
                            </a>

                            {/* Fullscreen modal (hidden until clicked) */}
                            <div id={`img${i}`} className="lightbox">
                                <a href="#" className="close">&times;</a>
                                <img src={item.popup} alt={`full-${i}`} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GallerySection;

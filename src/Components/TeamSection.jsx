import React from "react";
import Slider from "react-slick";
import team from '../assets/team/team-1.jpg'
import team1 from '../assets/team/team-2.jpg'
import team2 from '../assets/team/team-3.jpg'
import team3 from '../assets/team/team-4.jpg'
import team4 from '../assets/team/team-5.jpg'
import team5 from '../assets/team/team-6.jpg'

const TeamSection = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3, // show 3 trainers at once
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        responsive: [
            {
                breakpoint: 992, // tablets
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 576, // mobile
                settings: { slidesToShow: 1 },
            },
        ],
    };

    const teamMembers = [
        { img: team, name: "Athart Rachel", role: "Gym Trainer" },
        { img: team1, name: "John Doe", role: "Fitness Coach" },
        { img: team5, name: "Emily Smith", role: "Yoga Trainer" },
        { img: team3, name: "Chris Paul", role: "Weight Trainer" },
        { img: team4, name: "Sarah Lee", role: "CrossFit Coach" },
        { img: team2, name: "Michael Ray", role: "Bodybuilder" },
    ];

    return (
        <section className="team-section team-page spad">
            <div className="container">
                <Slider {...settings}>
                    {teamMembers.map((member, index) => (
                        <div key={index} className="p-2">
                            <div
                                className="ts-item set-bg"
                                style={{
                                    backgroundImage: `url(${member.img})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    height: "350px",
                                    borderRadius: "10px",
                                    position: "relative",
                                    overflow: "hidden",
                                }}
                            >
                                <div
                                    className="ts_text text-white text-center"
                                    style={{
                                        position: "absolute",
                                        bottom: "20px",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                    }}
                                >
                                    <h4>{member.name}</h4>
                                    <span>{member.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>

    );
};

export default TeamSection;

import React, { useState } from "react";
import '../styles/Schedule.css'
const Schedule = () => {
    const [filter, setFilter] = useState("all");

    const scheduleData = [
        {
            className: "Fitness Class",
            days: ["monday", "tuesday"],
            slots: ["Monday 10:00AM - 11:30AM", "Tuesday 2:00PM - 3:30PM"],
            trainer: "William G. Stewart",
        },
        {
            className: "Muscle Training",
            days: ["friday", "thursday"],
            slots: ["Friday 10:00AM - 11:30AM", "Thursday 2:00PM - 3:30PM"],
            trainer: "Paul D. Newman",
        },
        {
            className: "Body Building",
            days: ["tuesday", "monday"],
            slots: ["Tuesday 10:00AM - 11:30AM", "Monday 2:00PM - 3:30PM"],
            trainer: "Boyd C. Harris",
        },
        {
            className: "Yoga Training Class",
            days: ["wednesday", "friday"],
            slots: ["Wednesday 10:00AM - 11:30AM", "Friday 2:00PM - 3:30PM"],
            trainer: "Hector T. Daigle",
        },
        {
            className: "Advanced Training",
            days: ["thursday", "wednesday"],
            slots: ["Thursday 10:00AM - 11:30AM", "Wednesday 2:00PM - 3:30PM"],
            trainer: "Bret D. Bowers",
        },
    ];

    const filters = ["all", "monday", "tuesday", "wednesday", "thursday", "friday"];

    return (
        <section id="schedule" className="schedule-section">
            <div className="container">
                {/* Heading */}
                <div className="text-center mb-5">
                    <h2 className="schedule-title">
                        Classes <span>Schedule</span>
                    </h2>
                    <p className="schedule-desc">
                        Choose your day to find the perfect workout session.
                    </p>
                </div>

                {/* Filters */}
                <div className="filter-buttons">
                    {filters.map((day) => (
                        <button
                            key={day}
                            className={`filter-btn ${filter === day ? "active" : ""}`}
                            onClick={() => setFilter(day)}
                        >
                            {day.charAt(0).toUpperCase() + day.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="table-container">
                    <table className="schedule-table">
                        <thead>
                            <tr>
                                <th>Class</th>
                                <th>Time Slot 1</th>
                                <th>Time Slot 2</th>
                                <th>Trainer</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scheduleData
                                .filter(
                                    (row) => filter === "all" || row.days.includes(filter)
                                )
                                .map((row, index) => (
                                    <tr key={index}>
                                        <td className="class-name">{row.className}</td>
                                        <td>{row.slots[0]}</td>
                                        <td>{row.slots[1]}</td>
                                        <td className="trainer-name">{row.trainer}</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    {scheduleData.filter(
                        (row) => filter === "all" || row.days.includes(filter)
                    ).length === 0 && (
                            <p className="no-class">No classes available for {filter}.</p>
                        )}
                </div>
            </div>
        </section>
    );
};

export default Schedule;

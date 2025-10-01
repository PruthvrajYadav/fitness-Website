import React from 'react'

{/* <script> */ }
document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".schedule-filter button");
    const items = document.querySelectorAll(".ts-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            // remove active class from all buttons
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-tsfilter");

            items.forEach((item) => {
                if (filter === "all" || item.classList.contains(filter)) {
                    item.style.display = "table-cell";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});
{/* </script> */ }
function Filter() {
    return (
        <div>Filter</div>
    )
}

export default Filter
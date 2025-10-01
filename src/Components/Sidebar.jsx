import React from "react";
// import "//Sidebar.css"; // <-- place the CSS here
import '../styles/Sidebar.css'

function Sidebar() {
    return (
        <aside className="sidebar">

            {/* Recent Posts */}
            <div className="single_sidebar_widget popular_post_widget">
                <h3 className="widget_title">Recent Post</h3>

                <div className="media post_item">
                    <img src="/assets/m4.jpg" alt="post" />
                    <div className="media-body">
                        <a href="blog_details.html"><h3>From life was you fish...</h3></a>
                        <p>January 12, 2019</p>
                    </div>
                </div>

                <div className="media post_item">
                    <img src="/assets/muscle.jpg" alt="post" />
                    <div className="media-body">
                        <a href="blog_details.html"><h3>Amazing Hubble</h3></a>
                        <p>02 Hours ago</p>
                    </div>
                </div>
            </div>

            {/* Tag Cloud */}
            <div className="single_sidebar_widget tag_cloud_widget">
                <h4 className="widget_title">Tag Clouds</h4>
                <ul className="list">
                    <li><a href="#">project</a></li>
                    <li><a href="#">love</a></li>
                    <li><a href="#">technology</a></li>
                    <li><a href="#">travel</a></li>
                    <li><a href="#">restaurant</a></li>
                    <li><a href="#">life style</a></li>
                </ul>
            </div>

            {/* Instagram Feeds */}
            <div className="single_sidebar_widget instagram_feeds">
                <h4 className="widget_title">Instagram Feeds</h4>
                <ul className="instagram_row">
                    <li><a href="#"><img src="/assets/img.jpg" alt="" /></a></li>
                    <li><a href="#"><img src="/assets/img9.jpg" alt="" /></a></li>
                    <li><a href="#"><img src="/assets/w1.jpg" alt="" /></a></li>
                    <li><a href="#"><img src="/assets/img5.jpg" alt="" /></a></li>
                    <li><a href="#"><img src="/assets/img2.jpg" alt="" /></a></li>
                    <li><a href="#"><img src="/assets/weight.jpg" alt="" /></a></li>
                </ul>
            </div>

        </aside>
    );
}

export default Sidebar;

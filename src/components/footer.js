import React from "react";
import { Link } from "react-router-dom";


function Footer() {
    return (
        <div className="py-6 px-6 text-center">
            <p className="mb-0 fs-4">Design and Developed by <Link to="https://adminmart.com/" target="_blank"
                className="pe-1 text-primary text-decoration-underline">AdminMart.com</Link>Distributed by 
                <Link to="https://themewagon.com/" target="_blank"
                className="pe-1 text-primary text-decoration-underline">ThemeWagon</Link>
            </p>
        </div>
    );
}

export default Footer;
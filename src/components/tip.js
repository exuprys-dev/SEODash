import React from "react";
import product from "../assets/images/backgrounds/product-tip.png";

function Tip() {
    return (
        <>
            <div className="card">
                <div className="card-body text-center">
                    <img src={product} alt="image" className="img-fluid" width="205"/>
                        <h4 className="mt-7">Productivity Tips!</h4>
                        <p className="card-subtitle mt-2 mb-3">Duis at orci justo nulla in libero id leo
                            molestie sodales phasellus justo.</p>
                        <button className="btn btn-primary mb-3">View All Tips</button>
                </div>
            </div>
        </>
    );
}

export default Tip;
import React from "react";
import { Link } from "react-router-dom";




function Card() {
    return (
        <>
            <div className="col-lg-4">
                <div className="card overflow-hidden hover-img">
                    <div className="position-relative">
                        <Link to="/blog-details">
                            <img src="../assets/images/blog/blog-img1.jpg" className="card-img-top" alt="matdash-img"/>
                        </Link>
                        <span
                            className="badge text-bg-light text-dark fs-2 lh-sm mb-9 me-9 py-1 px-2 fw-semibold position-absolute bottom-0 end-0">2
                            min Read</span>
                        <img src="../assets/images/profile/user-3.jpg" alt="matdash-img"
                            className="img-fluid rounded-circle position-absolute bottom-0 start-0 mb-n9 ms-9" width="40" height="40"
                            data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Georgeanna Ramero" />
                    </div>
                    <div className="card-body p-4">
                        <span className="badge text-bg-light fs-2 py-1 px-2 lh-sm  mt-3">Social</span>
                        <Link className="d-block my-4 fs-5 text-dark fw-semibold link-primary" to="#">As yen tumbles, gadget-loving
                            Japan goes
                            for secondhand iPhones</Link>
                        <div className="d-flex align-items-center gap-4">
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-eye text-dark fs-5"></i>9,125
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-message-2 text-dark fs-5"></i>3
                            </div>
                            <div className="d-flex align-items-center fs-2 ms-auto">
                                <i className="ti ti-point text-dark"></i>Mon, Dec 19
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4">
                <div className="card overflow-hidden hover-img">
                    <div className="position-relative">
                        <Link to="/blog-details">
                            <img src="../assets/images/blog/blog-img2.jpg" className="card-img-top" alt="matdash-img" />
                        </Link>
                        <span
                            className="badge text-bg-light text-dark fs-2 lh-sm mb-9 me-9 py-1 px-2 fw-semibold position-absolute bottom-0 end-0">2
                            min Read</span>
                        <img src="../assets/images/profile/user-2.jpg" alt="matdash-img"
                            className="img-fluid rounded-circle position-absolute bottom-0 start-0 mb-n9 ms-9" width="40" height="40"
                            data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Georgeanna Ramero" />
                    </div>
                    <div className="card-body p-4">
                        <span className="badge text-bg-light fs-2 py-1 px-2 lh-sm  mt-3">Gadget</span>
                        <Link className="d-block my-4 fs-5 text-dark fw-semibold link-primary" to="#">Intel loses bid to revive
                            antitrust case
                            against patent foe Fortress</Link>
                        <div className="d-flex align-items-center gap-4">
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-eye text-dark fs-5"></i>4,150
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-message-2 text-dark fs-5"></i>38
                            </div>
                            <div className="d-flex align-items-center fs-2 ms-auto">
                                <i className="ti ti-point text-dark"></i>Sun, Dec 18
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4">
                <div className="card overflow-hidden hover-img">
                    <div className="position-relative">
                        <Link to="/blog-details">
                            <img src="../assets/images/blog/blog-img3.jpg" className="card-img-top" alt="matdash-img" />
                        </Link>
                        <span
                            className="badge text-bg-light text-dark fs-2 lh-sm mb-9 me-9 py-1 px-2 fw-semibold position-absolute bottom-0 end-0">2
                            min Read</span>
                        <img src="../assets/images/profile/user-3.jpg" alt="matdash-img"
                            className="img-fluid rounded-circle position-absolute bottom-0 start-0 mb-n9 ms-9" width="40" height="40"
                            data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Georgeanna Ramero" />
                    </div>
                    <div className="card-body p-4">
                        <span className="badge text-bg-light fs-2 py-1 px-2 lh-sm  mt-3">Health</span>
                        <Link    className="d-block my-4 fs-5 text-dark fw-semibold link-primary" to="#">COVID outbreak deepens as more
                            lockdowns
                            loom in China</Link>
                        <div className="d-flex align-items-center gap-4">
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-eye text-dark fs-5"></i>9,480
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <i className="ti ti-message-2 text-dark fs-5"></i>12
                            </div>
                            <div className="d-flex align-items-center fs-2 ms-auto">
                                <i className="ti ti-point text-dark"></i>Sat, Dec 17
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card;
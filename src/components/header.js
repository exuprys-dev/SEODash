import React from "react";
import { Link } from "react-router-dom";
import user from "../assets/images/profile/user-1.jpg";



function Header() {
    return (
        <>
            <header className="app-header">
                <nav className="navbar navbar-expand-lg navbar-light">
                    <ul className="navbar-nav">
                        <li className="nav-item d-block d-xl-none">
                            <Link className="nav-link sidebartoggler nav-icon-hover" id="headerCollapse" to="#">
                                <i className="ti ti-menu-2"></i>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-icon-hover" to="#">
                                <i className="ti ti-bell-ringing"></i>
                                <div className="notification bg-primary rounded-circle"></div>
                            </Link>
                        </li>
                    </ul>
                    <div className="navbar-collapse justify-content-end px-0" id="navbarNav">
                        <ul className="navbar-nav flex-row ms-auto align-items-center justify-content-end">
                            <Link to="#" target="_blank" className="btn btn-primary me-2"><span className="d-none d-md-block">Check Pro
                                Version</span> <span className="d-block d-md-none">Pro</span></Link>
                            <Link to="#" target="_blank" className="btn btn-success"><span className="d-none d-md-block">Download Free </span>
                                <span className="d-block d-md-none">Free</span></Link>
                            <li className="nav-item dropdown">
                                <Link className="nav-link nav-icon-hover" to="#" id="drop2" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img src={user} alt="" width="35" height="35" className="rounded-circle" />
                                </Link>
                                <div className="dropdown-menu dropdown-menu-end dropdown-menu-animate-up" aria-labelledby="drop2">
                                    <div className="message-body">
                                        <Link to="#" className="d-flex align-items-center gap-2 dropdown-item">
                                            <i className="ti ti-user fs-6"></i>
                                            <p className="mb-0 fs-3">My Profile</p>
                                        </Link>
                                        <Link to="#" className="d-flex align-items-center gap-2 dropdown-item">
                                            <i className="ti ti-mail fs-6"></i>
                                            <p className="mb-0 fs-3">My Account</p>
                                        </Link>
                                        <Link to="#" className="d-flex align-items-center gap-2 dropdown-item">
                                            <i className="ti ti-list-check fs-6"></i>
                                            <p className="mb-0 fs-3">My Task</p>
                                        </Link>
                                        <a href="./authentication-login.html" className="btn btn-outline-primary mx-3 mt-2 d-block">Logout</a>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header;
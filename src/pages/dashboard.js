import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logos/logo-light.svg";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Footer from "../components/footer";
import Card from "../components/card";
import Traffic from "../components/traffic";
import Session from "../components/session";
import Tip from "../components/tip";
import View from "../components/view";




function Dashboard() {
    return (
        <>
            <div className="page-wrapper" id="main-wrapper" data-layout="vertical" data-navbarbg="skin6" data-sidebartype="full"
                data-sidebar-position="fixed" data-header-position="fixed">
                {/* <!-- Sidebar Start --> */}
                <aside className="left-sidebar">
                    {/* <!-- Sidebar scroll--> */}
                    <div>
                        <div className="brand-logo d-flex align-items-center justify-content-between">
                            <Link to="/" className="text-nowrap logo-img">
                                <img src={logo} alt="" />
                            </Link>
                            <div className="close-btn d-xl-none d-block sidebartoggler cursor-pointer" id="sidebarCollapse">
                                <i className="ti ti-x fs-8"></i>
                            </div>
                        </div>
                        <Sidebar />
                        <div className="body-wrapper">
                            <Header />
                            <div className="container-fluid">
                                <div className="row">
                                    <div className="col-md-8">
                                        <Traffic />
                                        <div className="col-md-4">
                                            <Tip />
                                        </div>
                                        <div className="col-md-8">
                                            <View />
                                        </div>
                                        <div className="col-md-4">
                                            <Session />
                                        </div>
                                        <Card />
                                        <Footer />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
                {/* <!-- Sidebar End --> */}
            </div>
        </>
    )
}

export default Dashboard;
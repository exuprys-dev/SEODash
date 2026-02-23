import React from "react";
import Header from "./header";
import Sidebar from "./sidebar";
import Footer from "./footer";

const style = {
    height: "calc(100vh - 250px)",
    width: "100%"
}

function Icons() {
    return (
        <>
            <Header />
            <Sidebar />
            <div className="card w-100 h-100 position-relative overflow-hidden">
                <div className="card-body">
                    <h5 className="card-title fw-semibold mb-4">Icons</h5>
                    <iframe 
                        src="https://tabler-icons.io/" 
                        frameborder="0" 
                        style={style}
                        data-simplebar=""
                        title="Tabler Icons"
                    ></iframe>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Icons;
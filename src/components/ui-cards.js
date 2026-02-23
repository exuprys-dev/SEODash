import React from "react";
import { Link } from "react-router-dom";
import Header from "./header";
import Sidebar from "./sidebar";
import Footer from "./footer";
import product from "../assets/images/products/s4.jpg";




function UICards() {
    return (
        <>
            <Header />
            <Sidebar />
            <div className="card">
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-4">
                            <h5 className="card-title fw-semibold mb-4">Card</h5>
                            <div className="card">
                                <img src={product} className="card-img-top" alt="..."/>
                                    <div className="card-body">
                                        <h5 className="card-title">Card title</h5>
                                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of
                                            the
                                            card's content.</p>
                                        <Link to="#" className="btn btn-primary">Go somewhere</Link>
                                    </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <h5 className="card-title fw-semibold mb-4">Header and footer</h5>
                            <div className="card">
                                <div className="card-header">
                                    Featured
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title">Special title treatment</h5>
                                    <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                                    <Link to="#" className="btn btn-primary">Go somewhere</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <h5 className="card-title fw-semibold mb-4">Titles, text, and links</h5>
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Card title</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
                                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of
                                        the
                                        card's content.</p>
                                    <Link to="#" className="card-link">Card link</Link>
                                    <Link to="#" className="card-link">Another link</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default UICards;
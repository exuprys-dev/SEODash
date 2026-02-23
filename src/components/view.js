import React from "react";
import { Link } from "react-router-dom";




function View() {
    return (
        <>
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">View by page title and screen class</h5>
                    <div className="table-responsive">
                        <table className="table text-nowrap align-middle mb-0">
                            <thead>
                                <tr className="border-2 border-bottom border-primary border-0">
                                    <th scope="col" className="ps-0">Page Title</th>
                                    <th scope="col">Link</th>
                                    <th scope="col" className="text-center">Pageviews</th>
                                    <th scope="col" className="text-center">Page Value</th>
                                </tr>
                            </thead>
                            <tbody className="table-group-divider">
                                <tr>
                                    <th scope="row" className="ps-0 fw-medium">
                                        <span className="table-link1 text-truncate d-block">Welcome to our
                                            website</span>
                                    </th>
                                    <td>
                                        <Link to="/" className="link-primary text-dark fw-medium d-block">/index.html</Link>
                                    </td>
                                    <td className="text-center fw-medium">18,456</td>
                                    <td className="text-center fw-medium">$2.40</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="ps-0 fw-medium">
                                        <span className="table-link1 text-truncate d-block">Modern Admin
                                            Dashboard Template</span>
                                    </th>
                                    <td>
                                        <Link to="/dashboard" className="link-primary text-dark fw-medium d-block">/dashboard</Link>
                                    </td>
                                    <td className="text-center fw-medium">17,452</td>
                                    <td className="text-center fw-medium">$0.97</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="ps-0 fw-medium">
                                        <span className="table-link1 text-truncate d-block">Explore our
                                            product catalog</span>
                                    </th>
                                    <td>
                                        <Link to="/product-checkout" 
                                            className="link-primary text-dark fw-medium d-block">/product-checkout</Link>
                                    </td>
                                    <td className="text-center fw-medium">12,180</td>
                                    <td className="text-center fw-medium">$7,50</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="ps-0 fw-medium">
                                        <span className="table-link1 text-truncate d-block">Comprehensive
                                            User Guide</span>
                                    </th>
                                    <td>
                                        <Link to="/docs" className="link-primary text-dark fw-medium d-block">/docs</Link>
                                    </td>
                                    <td className="text-center fw-medium">800</td>
                                    <td className="text-center fw-medium">$5,50</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="ps-0 fw-medium border-0">
                                        <span className="table-link1 text-truncate d-block">Check out our
                                            services</span>
                                    </th>
                                    <td className="border-0">
                                        <Link to="/services" className="link-primary text-dark fw-medium d-block">/services</Link>
                                    </td>
                                    <td className="text-center fw-medium border-0">1300</td>
                                    <td className="text-center fw-medium border-0">$2,15</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

export default View;
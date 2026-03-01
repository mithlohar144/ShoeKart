import React, { useEffect } from "react";
import "../styles/solutions.css";
import bannerImage from "../Images/promo_banner_4.png";
import facilityImg from "../Images/product1.png";
import hygieneImg from "../Images/product3.png";
import bulkImg from "../Images/product2.png";
import customImg from "../Images/product5.png";

const SolutionsPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="solutions-page">
            {/* Hero Section */}
            <div
                className="solutions-hero"
                style={{ backgroundImage: `url(${bannerImage})` }}
            >
                <div className="solutions-hero-overlay">
                    <div className="solutions-container">
                        <h1 className="solutions-title">Enterprise-Grade Solutions</h1>
                        <p className="solutions-subtitle">
                            Comprehensive industrial hygiene, maintenance, and logistics ecosystems scaled for commercial performance.
                        </p>
                    </div>
                </div>
            </div>

            {/* Solutions Grid */}
            <div className="solutions-container solutions-content">
                <div className="solutions-header">
                    <h2>Our Core Capabilities</h2>
                    <p>Auronix empowers B2B partners across four primary vectors.</p>
                </div>

                <div className="solutions-grid">
                    {/* Solution 1 */}
                    <div className="solution-card">
                        <div className="solution-img-wrapper">
                            <img src={facilityImg} alt="Facility Maintenance" />
                        </div>
                        <div className="solution-body">
                            <h3>Facility Maintenance Systems</h3>
                            <p>Heavy-duty floor scrubbing machinery and commercial-grade maintenance assets designed to keep warehouses and factories fully operational.</p>
                            <ul>
                                <li>✓ Ride-on automated scrubbers</li>
                                <li>✓ High-pressure cleaning systems</li>
                                <li>✓ Preventative maintenance tools</li>
                            </ul>
                        </div>
                    </div>

                    {/* Solution 2 */}
                    <div className="solution-card">
                        <div className="solution-img-wrapper">
                            <img src={hygieneImg} alt="Industrial Hygiene" />
                        </div>
                        <div className="solution-body">
                            <h3>Industrial Hygiene & Sanitation</h3>
                            <p>Complete commercial janitorial setups and hospital-grade sanitization tools built for high compliance environments.</p>
                            <ul>
                                <li>✓ Professional janitorial carts</li>
                                <li>✓ Disinfectant spray systems</li>
                                <li>✓ Deep-clean protocols</li>
                            </ul>
                        </div>
                    </div>

                    {/* Solution 3 */}
                    <div className="solution-card">
                        <div className="solution-img-wrapper">
                            <img src={bulkImg} alt="Bulk Chemical Supply" />
                        </div>
                        <div className="solution-body">
                            <h3>Bulk Chemical Wholesale</h3>
                            <p>Direct-to-warehouse logistics for industrial solvents, degreasers, and surface cleaners distributed in high-yield vats and drums.</p>
                            <ul>
                                <li>✓ 55-Gallon industrial drums</li>
                                <li>✓ Commercial laundry detergents</li>
                                <li>✓ Wholesale B2B pricing models</li>
                            </ul>
                        </div>
                    </div>

                    {/* Solution 4 */}
                    <div className="solution-card">
                        <div className="solution-img-wrapper">
                            <img src={customImg} alt="Chemical Dosing Systems" />
                        </div>
                        <div className="solution-body">
                            <h3>Automated Dosing Solutions</h3>
                            <p>Wall-mounted smart chemical dispensing units that ensure exact dilution ratios, reducing waste and protecting staff.</p>
                            <ul>
                                <li>✓ High-accuracy mixture rates</li>
                                <li>✓ Stainless steel distribution</li>
                                <li>✓ Facility-wide integration</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Industry Focus Section */}
                <div className="solutions-industries">
                    <div className="industries-text">
                        <h2>Industries We Scale</h2>
                        <p>We build specialized pipelines for enterprise clients requiring rigorous standards and uninterrupted supply chains.</p>
                        <div className="industry-tags">
                            <span>Manufacturing Facilities</span>
                            <span>Commercial Real Estate</span>
                            <span>Hospitality & Aviation</span>
                            <span>Healthcare Campuses</span>
                            <span>Logistics Centers</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolutionsPage;

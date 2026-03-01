import React from "react";
import { Link } from "react-router-dom";
import { FiCheckCircle, FiShield, FiTrendingUp, FiGlobe } from "react-icons/fi";

const AboutPage = () => {
    return (
        <div style={styles.container}>
            {/* Hero Section */}
            <div style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>About Auronix</h1>
                    <p style={styles.heroSubtitle}>
                        Pioneering industrial hygiene and maintenance solutions for commercial enterprises nationwide.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div style={styles.mainContent}>
                <div style={styles.textSection}>
                    <h2 style={styles.sectionTitle}>Our Corporate Mission</h2>
                    <p style={styles.paragraph}>
                        Auronix Industrial Solutions is a premier B2B supplier specializing in industrial hygiene, commercial maintenance chemicals, and automated sanitation systems. We partner directly with large-scale organizations including manufacturing plants, hospitality chains, healthcare facilities, and aviation fleets.
                    </p>
                    <p style={styles.paragraph}>
                        Unlike retail consumer brands, our entire operational focus is dedicated to business clients. We understand that industrial environments demand high-performance, strictly regulated, and volume-scalable solutions. Our product catalog is formulated to meet uncompromising safety, environmental, and operational standards.
                    </p>
                </div>

                {/* Feature Grid */}
                <div style={styles.featureGrid}>
                    <div style={styles.featureCard}>
                        <div style={styles.iconWrapper}>
                            <FiShield style={styles.icon} />
                        </div>
                        <h3 style={styles.featureTitle}>ISO Certified Standards</h3>
                        <p style={styles.featureDesc}>ISO 9001:2015 certified manufacturing and compliance with global safety protocols.</p>
                    </div>

                    <div style={styles.featureCard}>
                        <div style={styles.iconWrapper}>
                            <FiGlobe style={styles.icon} />
                        </div>
                        <h3 style={styles.featureTitle}>Pan-India Logistics</h3>
                        <p style={styles.featureDesc}>Robust supply chain network ensuring uninterrupted bulk deliveries to multiple sites.</p>
                    </div>

                    <div style={styles.featureCard}>
                        <div style={styles.iconWrapper}>
                            <FiCheckCircle style={styles.icon} />
                        </div>
                        <h3 style={styles.featureTitle}>Technical Support</h3>
                        <p style={styles.featureDesc}>Dedicated account managers and technical specialists for product implementation.</p>
                    </div>

                    <div style={styles.featureCard}>
                        <div style={styles.iconWrapper}>
                            <FiTrendingUp style={styles.icon} />
                        </div>
                        <h3 style={styles.featureTitle}>Volume Scale</h3>
                        <p style={styles.featureDesc}>Formulated exclusively for high-volume commercial use and annual supply contracts.</p>
                    </div>
                </div>

                {/* Call to Action */}
                <div style={styles.ctaSection}>
                    <h2 style={styles.ctaTitle}>Become a Supply Partner</h2>
                    <p style={styles.ctaText}>
                        Streamline your procurement process with our dedicated B2B portal. Access bulk pricing, technical data sheets, and order history.
                    </p>
                    <div style={styles.buttonGroup}>
                        <Link to="/products" style={styles.primaryBtn}>View Catalog</Link>
                        <Link to="/contact" style={styles.secondaryBtn}>Contact Sales</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        fontFamily: "'Inter', 'Poppins', sans-serif",
        backgroundColor: "#ffffff",
    },
    heroSection: {
        backgroundColor: "#1a1a1a",
        padding: "80px 20px",
        textAlign: "center",
        backgroundImage: "linear-gradient(to right, #1a1a1a, #2c3e50)",
        borderBottom: "4px solid #e67e22",
    },
    heroContent: {
        maxWidth: "800px",
        margin: "0 auto",
    },
    heroTitle: {
        color: "#ffffff",
        fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
        fontWeight: "800",
        margin: "0 0 20px 0",
        letterSpacing: "1px",
        textTransform: "uppercase",
    },
    heroSubtitle: {
        color: "#a0a0a0",
        fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)",
        margin: "0",
        lineHeight: "1.6",
    },
    mainContent: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "60px 20px",
    },
    textSection: {
        maxWidth: "800px",
        margin: "0 auto 60px",
        textAlign: "center",
    },
    sectionTitle: {
        color: "#1a1a1a",
        fontSize: "2rem",
        fontWeight: "700",
        marginBottom: "24px",
    },
    paragraph: {
        color: "#555",
        fontSize: "1.1rem",
        lineHeight: "1.8",
        marginBottom: "20px",
    },
    featureGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "30px",
        marginBottom: "80px",
    },
    featureCard: {
        backgroundColor: "#f8f9fa",
        padding: "40px 30px",
        borderRadius: "12px",
        textAlign: "center",
        border: "1px solid #eee",
        transition: "transform 0.3s ease",
    },
    iconWrapper: {
        width: "60px",
        height: "60px",
        backgroundColor: "rgba(230, 126, 34, 0.1)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 20px",
    },
    icon: {
        fontSize: "24px",
        color: "#e67e22",
    },
    featureTitle: {
        color: "#1a1a1a",
        fontSize: "1.2rem",
        fontWeight: "600",
        marginBottom: "12px",
    },
    featureDesc: {
        color: "#666",
        fontSize: "0.95rem",
        lineHeight: "1.6",
        margin: "0",
    },
    ctaSection: {
        backgroundColor: "#1a1a1a",
        padding: "60px 40px",
        borderRadius: "16px",
        textAlign: "center",
    },
    ctaTitle: {
        color: "#ffffff",
        fontSize: "2rem",
        fontWeight: "700",
        marginBottom: "16px",
    },
    ctaText: {
        color: "#a0a0a0",
        fontSize: "1.1rem",
        maxWidth: "600px",
        margin: "0 auto 30px",
        lineHeight: "1.6",
    },
    buttonGroup: {
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
    },
    primaryBtn: {
        display: "inline-block",
        backgroundColor: "#e67e22",
        color: "#ffffff",
        padding: "14px 32px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "1.1rem",
        transition: "opacity 0.2s",
    },
    secondaryBtn: {
        display: "inline-block",
        backgroundColor: "transparent",
        color: "#ffffff",
        padding: "12px 30px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "1.1rem",
        border: "2px solid #ffffff",
        transition: "background-color 0.2s, color 0.2s",
    },
};

export default AboutPage;

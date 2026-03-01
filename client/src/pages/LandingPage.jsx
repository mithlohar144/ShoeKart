import { useEffect, useRef, useContext } from "react";
import hygieneImg from "../Images/hygiene.png";
import maintenanceImg from "../Images/maintenance.png";
import logisticsImg from "../Images/logistics.png";
import Card from "../components/Card";
import Container from "../components/Container";
import Countdown from "../components/Countdown";
import BannerSection from "../components/BannerSection";
import FeaturedIcon from "../components/FeaturedIcon";
import LandingBanner from "../components/LandingBanner";
import "../styles/landingpage.css";
import { useLocation } from "react-router-dom";
import { LoadingContext } from "./HomeLayout";

const LandingPage = () => {
  const { data, setData } = useContext(LoadingContext);
  const trendingRef = useRef(null);
  const scrollToTop = () => {
    trendingRef.current.scrollIntoView({ behavior: "smooth" });
  };
  const location = useLocation();
  useEffect(() => {
    if (location.state?.scrollToTop) {
      scrollToTop();
    }
  }, [location.state]);

  return (
    <>
      <LandingBanner />

      <section id="trending" className="title">
        <h1>Our Industrial Segments</h1>
      </section>

      <section className="shopping-gender">
        <div className="segment-card">
          <img src={hygieneImg} alt="Industrial Hygiene" />
          <h3 className="segment-title">Industrial Hygiene</h3>
        </div>
        <div className="segment-card">
          <img src={maintenanceImg} alt="Commercial Maintenance" />
          <h3 className="segment-title">Commercial Maintenance</h3>
        </div>
        <div className="segment-card">
          <img src={logisticsImg} alt="Bulk Supply Logistics" />
          <h3 className="segment-title">Bulk Supply Logistics</h3>
        </div>
      </section>

      <section id="trending" className="title">
        <h1>Latest Product Catalog</h1>
        <h2>industrial-grade chemicals & maintenance solutions</h2>
      </section>

      <Container />

      {data?.featured && data.featured.length > 0 && (
        <>
          <section id="featuredProd" className="title">
            <h1>High-Demand Products</h1>
            <h2>trusted by India's leading enterprises</h2>
          </section>

          <section className="Featured-products">
            <div className="product-container">
              {data.featured.map((item) => {
                return <Card key={item._id} {...item} />;
              })}
            </div>
          </section>
        </>
      )}

      <Countdown />
      <div ref={trendingRef} style={{ marginBottom: "15px" }}></div>
      {data?.trending && data.trending.length > 0 && (
        <>
          <section className="title">
            <h1>Volume Pricing Specials</h1>
            <h2>exclusive rates for contract partners</h2>
          </section>
          <section className="Featured-products">
            <div className="product-container">
              {data.trending.map((item) => {
                return <Card key={item._id} {...item} />;
              })}
            </div>
          </section>
        </>
      )}
      <FeaturedIcon />
      <BannerSection />
    </>
  );
};

export default LandingPage;

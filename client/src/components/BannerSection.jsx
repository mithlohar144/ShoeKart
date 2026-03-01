import b1 from "../Images/promo_banner_1.png";
import b2 from "../Images/promo_banner_2.png";
import b3 from "../Images/promo_banner_3.png";
import b4 from "../Images/promo_banner_4.png";
import b5 from "../Images/promo_banner_5.png";

const BannerSection = () => {
  return (
    <section className="banner">
      <div className="banner-row-1">
        <img src={b1} alt="Promo Banner" />
        <img src={b2} alt="Promo Banner" />
        <img className="banner3" src={b3} alt="Promo Banner" />
      </div>
      <div className="banner-row-2">
        <img className="banner3" src={b4} alt="Promo Banner" />
        <img src={b5} alt="Promo Banner" />
      </div>
    </section>
  );
};

export default BannerSection;

import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import Star from "./Star";
import { memo, useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import SizeModal from "./SizeModal";
const Card = (data) => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const toTitleCase = (word) => {
    let letterCapitalizer = (match) =>
      match.substring(0, 1).toUpperCase() + match.substring(1);
    return word.split(" ").map(letterCapitalizer).join(" ");
  };
  const handleAddToCart = async (len) => {
    try {
      if (!auth) {
        toast.error("Partner login required to order");
        navigate("/login");
        return;
      } else if (len === 0) {
        toast.error("Currently out of stock");
        return;
      }
      setShowModal((prev) => !prev);
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const totalStock = data.sizeQuantity
    ? data.sizeQuantity.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  return (
    <div className="card-container">
      {showModal && (
        <SizeModal
          id={data._id}
          size={data.sizeQuantity}
          onClose={() => setShowModal((prev) => !prev)}
        />
      )}
      <Link to={`/product/${data.slug || data.sku}`} style={{ textDecoration: "none" }}>
        <div className="image-div" style={{ position: 'relative' }}>
          <img src={data.image} alt="image" height="240px" loading="lazy" />
          <span style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            background: 'linear-gradient(135deg, #e67e22, #d35400)',
            color: '#fff',
            fontSize: '9px',
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: '2px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}>Industrial</span>
        </div>
      </Link>
      <div className="desc">
        <Link to={`/product/${data.slug || data.sku}`} style={{ textDecoration: "none" }}>
          <h5 style={{ color: '#e67e22', fontSize: '12px', fontWeight: 600, letterSpacing: '0.5px' }}>{data.brand}</h5>
          <h6>{toTitleCase(data.name)}</h6>
        </Link>
        <div className="star">
          {<Star rating={data.ratingScore / data.ratings.length || 0} />}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4>₹ {data.price}</h4>
          <span style={{
            fontSize: '10px',
            color: '#888',
            fontWeight: 500,
          }}>MOQ: {data.sizeQuantity?.[0]?.size || 1}L</span>
        </div>
      </div>
      <button
        className="btn-cart"
        onClick={() => handleAddToCart(data.sizeQuantity.length)}
      >
        <span className="add-to-cart">
          <FaShoppingCart />
        </span>
      </button>
    </div>
  );
};

export default memo(Card);

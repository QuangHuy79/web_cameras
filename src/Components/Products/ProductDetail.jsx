import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductsListByIdApi } from "../../api/ProductsListApi";
import { useCart } from "../context/CartContext";
import "./ProductDetail.scss";

function ProductDetail({ id: propId }) {
  const { id: paramId } = useParams();
  const id = propId || paramId;
  const navigate = useNavigate();
  const { addToCart } = useCart();
  // function ProductDetail(props) {
  // // Nhận ID từ props (nếu có)
  // const propId = props.id;

  // // Nhận ID từ URL params (nếu có)
  // const { id: paramId } = useParams();

  // // Ưu tiên propId, fallback sang paramId
  // const id = propId !== undefined ? propId : paramId;

  const [isAdded, setIsAdded] = useState(false);
  const [product, setProduct] = useState(null);

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  useEffect(() => {
    if (!id) return; //🛡️ NGĂN GỌI API NẾU ID CHƯA TỒN TẠI
    ProductsListByIdApi(id)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Lỗi khi gọi API:", err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="productDetail_content text-white custom-shadow">
      <div className="product-card">
        <figure>
          <img src={product.img} alt="item-img" />
        </figure>
        <strong className="rating">{product.rating}</strong>
        <h4 className="title">{product.title}</h4>
        <h3 className="price">₹{product.price}</h3>
        <div className="d-flex justify-content-around mt-4">
          <button className="btn btn w-50" onClick={() => navigate("/")}>
            <i className="fas fa-long-arrow-alt-left me-2" />
            Continue Shopping
          </button>
          <button
            type="button"
            className={`btn w-50 btn ${isAdded ? "added" : ""}`}
            onClick={() => {
              addToCart(product); // truyền product vào addToCart
              handleAddToCart(); // để thay đổi trạng thái button Added
            }}
          >
            {isAdded ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

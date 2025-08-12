// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// // import { useCart } from "../context/CartContext";

// function Product(props) {
//   const { id, img, rating, title, price, ...rest } = props;
//   const [isAdded, setIsAdded] = useState(false);
//   // const { addItem } = useContext(cartContext);
//   const navigate = useNavigate();
//   const handleAddToCart = () => {
//     // here, we cannot directly pass the `props` as it is, if we need to access the same value within the child component. So, we've to pass it as a different prop like this- `{...props}`
//     const item = { ...props };
//     // addItem(item);

//     setIsAdded(true);

//     setTimeout(() => {
//       setIsAdded(false);
//     }, 3000);
//   };

//   return (
//     <div className="product_card">
//       <figure>
//         <img
//           src={img}
//           alt="item-img"
//           onClick={() => navigate(`/product/${id}`)}
//         />
//       </figure>
//       <strong className="rating">{rating}</strong>
//       <h4 className="title">{title}</h4>
//       <h3 className="price">₹ {price.toLocaleString()}</h3>
//       <button
//         type="button"
//         className={`btn ${isAdded ? "added" : ""}`}
//         onClick={handleAddToCart}
//       >
//         {isAdded ? "Added" : "Add to cart"}
//       </button>
//     </div>
//   );
// }

// export default Product;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Product(props) {
  const { id, img, rating, title, price } = props;
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const handleAddToCart = () => {
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 3000);
  };

  return (
    <div className="product_card">
      <figure>
        <img src={img} alt={title} onClick={() => navigate(`/product/${id}`)} />
      </figure>
      <strong className="rating">{rating}</strong>
      <h4 className="title">{title}</h4>
      {/* <h3 className="price">₹ {price.toLocaleString()}</h3> */}{" "}
      {/*price.toLocaleString() có thể lỗi nếu price không phải số*/}
      {/* <h3 className="price">₹ {(Number(price) || 0).toLocaleString()}</h3> */}
      <h3 className="price">
        {" "}
        {/*khi price là null/undefined hoặc chuỗi không hợp lệ thì cũng sẽ thành 0. */}
        {/* nghĩa là:
          Number(price) → ép price sang kiểu số.
          Ví dụ: "123" → 123
          "abc" → NaN
          null → 0
          undefined → NaN
          Number.isFinite(...) → kiểm tra có phải số hữu hạn hợp lệ không.
          123 ✅ true
          NaN ❌ false
          Infinity ❌ false
          Nếu là số hợp lệ (true), thì chạy Number(price).toLocaleString() để định dạng (thêm dấu phẩy phân cách hàng nghìn theo locale).
          1234567 → "1,234,567" (ở en-US)
          1234567 → "1.234.567" (ở vi-VN)
          Nếu không hợp lệ (false), hiển thị "N/A". */}
        ₹{" "}
        {Number.isFinite(Number(price))
          ? Number(price).toLocaleString()
          : "N/A"}
      </h3>
      <button
        type="button"
        className={`btn ${isAdded ? "added" : ""}`}
        onClick={() => {
          addToCart({ id, img, rating, title, price }); // truyền props vào addToCart
          handleAddToCart();
        }}
      >
        {isAdded ? "Added" : "Add to cart"}
      </button>
    </div>
  );
}

export default Product;

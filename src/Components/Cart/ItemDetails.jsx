// import React, { useState, useEffect } from "react";
// import { ProductsListByIdApi } from "../../api/ProductsListApi";
// import { useParams } from "react-router-dom";

// import { useCart } from "../context/CartContext";
// import "./ItemDetails.scss";
// function ItemDetails({ item, id: propId }) {
//   const { id: paramId } = useParams();
//   const id = propId || paramId;
//   const { removeFromCart, updateQuantity } = useCart();
//   const increaseQuantity = () => {
//     updateQuantity(item.id, item.quantity + 1);
//   };

//   const decreaseQuantity = () => {
//     if (item.quantity > 1) {
//       updateQuantity(item.id, item.quantity - 1);
//     }
//   };
//   const [product, setProduct] = useState([]);
//   useEffect(() => {
//     if (!id) return; //🛡️ NGĂN GỌI API NẾU ID CHƯA TỒN TẠI
//     ProductsListByIdApi(id)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error("Lỗi khi gọi API:", err));
//   }, [id]);

//   return (
//     <div>
//       <div className="card mb-3">
//         <div className="card-body">
//           <div className="d-flex justify-content-between">
//             {/* LEFT: Image + Title */}
//             <div className="d-flex flex-row align-items-center">
//               {/* <div>
//                 <img
//                   src={item.img}
//                   className="img-fluid rounded-3"
//                   alt={item.title}
//                   style={{ width: 65 }}
//                 />
//               </div>
//               <div className="ms-3">
//                 <h5>{item.title}</h5>
//                 <p className="small mb-0">{item.description}</p>
//               </div> */}
//               <div className="item-content">
//                 <figure>
//                   <img src={product.img} alt="item-img" />
//                 </figure>
//                 <strong className="rating">{product.rating}</strong>
//                 <h4 className="title">{product.title}</h4>
//                 <h3 className="price">₹{product.price}</h3>
//               </div>
//             </div>

//             {/* RIGHT: Quantity + Price + Delete */}
//             <div className="d-flex flex-row align-items-center gap-3">
//               {/* Quantity */}
//               <div className="d-flex align-items-center gap-2">
//                 <button
//                   className="btn btn-sm btn-outline-secondary"
//                   onClick={decreaseQuantity}
//                 >
//                   −
//                 </button>

//                 <h5 className="fw-normal mb-0">{item.quantity}</h5>

//                 <button
//                   className="btn btn-sm btn-outline-primary"
//                   onClick={increaseQuantity}
//                 >
//                   +
//                 </button>
//               </div>

//               {/* Price */}
//               <div style={{ width: 80 }}>
//                 <h5 className="mb-0">
//                   ${(item.price * item.quantity).toFixed(2)}
//                 </h5>
//               </div>

//               {/* Delete */}
//               <a
//                 href="#!"
//                 style={{ color: "#cecece" }}
//                 onClick={() => removeFromCart(item.id)} // ✅ xoá sản phẩm
//               >
//                 <i className="fas fa-trash-alt" />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ItemDetails;

// import React, { useState, useEffect } from "react";
// import { ProductsListByIdApi } from "../../api/ProductsListApi";
// import { useParams } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import "./ItemDetails.scss";

// function ItemDetails({ item, id: propId }) {
//   // Gọi hook useCart luôn ở đầu component
//   const { removeFromCart, updateQuantity } = useCart();

//   // Lấy id ưu tiên: propId, paramId, hoặc item.id
//   const { id: paramId } = useParams();
//   const id = propId || paramId || (item && item.id);

//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     if (!id) return;
//     ProductsListByIdApi(id)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error("Lỗi khi gọi API:", err));
//   }, [id]);

//   const increaseQuantity = () => {
//     if (item?.id) updateQuantity(item.id, item.quantity + 1);
//   };

//   const decreaseQuantity = () => {
//     if (item?.quantity > 1) updateQuantity(item.id, item.quantity - 1);
//   };

//   if (!id) {
//     return (
//       <div className="card mb-3">
//         <div className="card-body">
//           <p>Không tìm thấy ID sản phẩm để hiển thị.</p>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="card mb-3">
//         <div className="card-body">
//           <p>Loading product details...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="card mb-3">
//       <div className="card-body">
//         <div className="d-flex justify-content-between">
//           {/* LEFT: Image + Title */}
//           <div className="d-flex flex-row align-items-center">
//             <div className="item-content">
//               <figure>
//                 <img src={product.img} alt={product.title || "item-img"} />
//               </figure>
//               <strong className="rating">{product.rating}</strong>
//               <h4 className="title">{product.title}</h4>
//               <h3 className="price">₹{product.price}</h3>
//             </div>
//           </div>

//           {/* RIGHT: Quantity + Price + Delete */}
//           <div className="d-flex flex-row align-items-center gap-3">
//             {/* Quantity */}
//             <div className="d-flex align-items-center gap-2">
//               <button
//                 className="btn btn-sm btn-outline-secondary"
//                 onClick={decreaseQuantity}
//               >
//                 −
//               </button>

//               <h5 className="fw-normal mb-0">{item?.quantity ?? 0}</h5>

//               <button
//                 className="btn btn-sm btn-outline-primary"
//                 onClick={increaseQuantity}
//               >
//                 +
//               </button>
//             </div>

//             {/* Price */}
//             <div style={{ width: 80 }}>
//               <h5 className="mb-0">
//                 ₹{((item?.price ?? 0) * (item?.quantity ?? 0)).toFixed(2)}
//               </h5>
//             </div>

//             {/* Delete */}
//             <a
//               href="#!"
//               style={{ color: "#cecece" }}
//               onClick={() => item?.id && removeFromCart(item.id)}
//             >
//               <i className="fas fa-trash-alt" />
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ItemDetails;

import React from "react";
import { useCart } from "../context/CartContext";
import "./ItemDetails.scss";

function ItemDetails({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  const increaseQuantity = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const decreaseQuantity = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  if (!item) return <p>Không có sản phẩm để hiển thị.</p>;

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          {/* LEFT: Image + Title */}
          <div className="d-flex flex-row align-items-center">
            <div className="item-content">
              <figure>
                <img src={item.img} alt={item.title} />
              </figure>
              <strong className="rating">{item.rating}</strong>
              <h4 className="title">{item.title}</h4>
              <h3 className="price">₹{item.price}</h3>
            </div>
          </div>

          {/* RIGHT: Quantity + Price + Delete */}
          <div className="d-flex flex-row align-items-center gap-3">
            {/* Quantity */}
            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={decreaseQuantity}
              >
                −
              </button>

              <h5 className="fw-normal mb-0">{item.quantity}</h5>

              <button
                className="btn btn-sm btn-outline-primary"
                onClick={increaseQuantity}
              >
                +
              </button>
            </div>

            {/* Price */}
            <div style={{ width: 80 }}>
              <h5 className="mb-0">
                ₹{(item.price * item.quantity).toFixed(2)}
              </h5>
            </div>

            {/* Delete */}
            <a
              href="#!"
              style={{ color: "#cecece" }}
              onClick={() => removeFromCart(item.id)}
            >
              <i className="fas fa-trash-alt" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;

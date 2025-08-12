// import React, { useState } from "react";
// import {
//   FaSearch,
//   FaShoppingCart,
//   FaUser,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import "./Header.css";
// import Image01 from "../../assets/Image01.jpg";

// const ReactHeaderTemplates = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [cartCount, setCartCount] = useState(3);

//   const menuCategories = [
//     "Products List",
//     "Main Courses",
//     "Desserts",
//     "Beverages",
//   ];

//   return (
//     <header className="bg-white shadow sticky-top z-50">
//       <nav className="container py-3">
//         <div className="d-flex align-items-center justify-content-between">
//           {/* Logo */}
//           <div className="d-flex align-items-center gap-3">
//             <img
//               src={Image01}
//               alt="Restaurant Logo"
//               className="rounded-circle object-fit-cover"
//               style={{ height: "48px", width: "48px" }}
//             />
//             <span className="fs-4 fw-bold text-warning hover-scale">
//               CamerasShop
//             </span>
//           </div>

//           {/* Menu categories (Desktop only) */}
//           <div className="d-none d-lg-flex gap-4">
//             {menuCategories.map((category) => (
//               <button
//                 key={category}
//                 className="btn btn-link text-secondary btn-press hover-orange "
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           {/* Search + Cart + User (Desktop only) */}
//           <div className="d-none d-lg-flex align-items-center gap-4">
//             <div className="position-relative">
//               <input
//                 type="text"
//                 placeholder="Search dishes..."
//                 className="form-control ps-5 input-focus-outline"
//                 style={{ width: "240px", borderRadius: "999px" }}
//               />
//               <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
//             </div>

//             <button className="btn position-relative hover-scale btn-press hover-orange ">
//               <FaShoppingCart className="fs-5 text-secondary hover-orange" />
//               <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-white badge-pulse">
//                 {cartCount}
//               </span>
//             </button>

//             <button className="btn hover-scale btn-press hover-orange">
//               <FaUser className="fs-5 text-secondary hover-orange" />
//             </button>
//           </div>

//           {/* Mobile toggle */}
//           <button
//             className="d-lg-none btn fs-4"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>

//         {/* Mobile menu */}
//         {isMenuOpen && (
//           <div className="d-lg-none mt-3">
//             {menuCategories.map((category) => (
//               <button
//                 key={category}
//                 className="btn w-100 text-start mb-2 bg-hover-orange"
//               >
//                 {category}
//               </button>
//             ))}

//             <div className="position-relative">
//               <input
//                 type="text"
//                 placeholder="Search dishes..."
//                 className="form-control ps-5 input-focus-outline"
//                 style={{ borderRadius: "999px" }}
//               />
//               <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   );
// };

// export default ReactHeaderTemplates;

// ====================================
// ***** Thêm Giỏ hàng *****

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Cart from "../Cart/Cart";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import "./Header.css";
import Image01 from "../../assets/Image01.jpg";

const ReactHeaderTemplates = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const [cartCount, setCartCount] = useState(3);
  const navigate = useNavigate(); // Chuyển hướng đến giỏ hàng
  const { openCart, cartItems } = useCart(); // ✅ thêm cartItems
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const menuCategories = [
    "Products List",
    "Main Courses",
    "Desserts",
    "Beverages",
  ];

  return (
    <header className="bg-white shadow sticky-top z-50">
      <nav className="container py-3">
        <div className="d-flex align-items-center justify-content-between">
          {/* Logo */}
          <div
            className="d-flex align-items-center gap-3"
            onClick={() => navigate("/")}
          >
            <img
              src={Image01}
              alt="Restaurant Logo"
              className="rounded-circle object-fit-cover"
              style={{ height: "48px", width: "48px" }}
            />
            <span className="fs-4 fw-bold text-warning hover-scale">Shop</span>
          </div>

          {/* Menu categories (Desktop only) */}
          <div className="d-none d-lg-flex gap-4">
            {menuCategories.map((category) => (
              <button
                key={category}
                className="btn btn-link text-secondary btn-press hover-orange "
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search + Cart + User (Desktop only) */}
          <div className="d-none d-lg-flex align-items-center gap-4">
            <div className="position-relative">
              <input
                type="text"
                placeholder="Search dishes..."
                className="form-control ps-5 input-focus-outline"
                style={{ width: "240px", borderRadius: "999px" }}
              />
              <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            </div>

            <button
              className="btn position-relative hover-scale btn-press hover-orange "
              onClick={openCart}
            >
              <FaShoppingCart className="fs-5 text-secondary hover-orange" />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-white badge-pulse">
                {totalItems}
              </span>
            </button>

            <button className="btn hover-scale btn-press hover-orange">
              <FaUser className="fs-5 text-secondary hover-orange" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="d-lg-none btn fs-4"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="d-lg-none mt-3">
            {menuCategories.map((category) => (
              <button
                key={category}
                className="btn w-100 text-start mb-2 bg-hover-orange"
              >
                {category}
              </button>
            ))}

            <div className="position-relative">
              <input
                type="text"
                placeholder="Search dishes..."
                className="form-control ps-5 input-focus-outline"
                style={{ borderRadius: "999px" }}
              />
              <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default ReactHeaderTemplates;

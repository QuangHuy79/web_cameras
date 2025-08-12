// import "./App.css";
// import Header from "./Components/Header and Footer/Header";
// import Footer from "./Components/Header and Footer/Footer";
// import ProductsList from "./Components/Products/ProductsList";
// import Cart from "./Components/Cart/Cart";

// function App() {
//   return (
//     <>
//       <Header></Header>
//       <ProductsList></ProductsList>
//       <Cart></Cart>
//       <Footer></Footer>
//     </>
//   );
// }

// export default App;

// ====================================
// ***** Thêm Giỏ hàng *****
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./Components/Header and Footer/Header";
import Footer from "./Components/Header and Footer/Footer";
import ProductsList from "./Components/Products/ProductsList";
import Cart from "./Components/Cart/Cart";
import { CartProvider } from "./Components/context/CartContext";
import ProductDetail from "./Components/Products/ProductDetail";

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Header></Header>
          <Routes>
            {/* Nơi định nghĩa trang chính */}
            <Route path="/" element={<ProductsList />} />
            {/* Trang chi tiết từng sản phẩm */}
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
          <Footer></Footer>
          <Cart></Cart>
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;

// function App() {
//   return (
//     <CartProvider>
//       <BrowserRouter>
//         <ReactHeaderTemplates onAuthOpen={() => setIsAuthOpen(true)} />
//         <Routes>
//           {/* Nơi định nghĩa các trang cụ thể theo URL */}
//           <Route path="/" element={<ResponsiveProductsGrid />} />
//           {/* Trang chính hiển thị danh sách sản phẩm */}
//           <Route path="/product/:id" element={<ProductDetail />} />
//           {/* Trang chi tiết từng sản phẩm */}
//           <Route path="*" element={<Navigate to="/" />} />
//           {/* Trang chi tiết từng sản phẩm */}
//         </Routes>
//         <ReactFooterTemplates />
//         <ShoppingCartTemplate />
//         <ToastContainer position="top-right" autoClose={3000} />
//         <AuthOverlay isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
//       </BrowserRouter>
//     </CartProvider>
//   );
// }

// export default App;

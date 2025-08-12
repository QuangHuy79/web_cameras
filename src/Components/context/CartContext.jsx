import React, { createContext, useContext, useReducer, useState } from "react";

// 1. Tạo context
const CartContext = createContext();

// 🎯 Reducer quản lý logic thêm / sửa / xoá sản phẩm
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existingItem = state.find((item) => item.id === product.id);
      if (existingItem) {
        // Nếu đã có sản phẩm → tăng số lượng
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Nếu chưa có → thêm mới
        return [...state, { ...product, quantity: 1 }];
      }
    }
    case "REMOVE_FROM_CART": {
      // Xóa sản phẩm khỏi giỏ hàng
      return state.filter((item) => item.id !== action.payload);
    }
    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      // Cập nhật số lượng sản phẩm
      return state.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    }
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

// 2. Provider bao bọc toàn app
export const CartProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, dispatch] = useReducer(cartReducer, []); // ✅ dùng reducer thay vì useState

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // ✅ Hàm thêm sản phẩm
  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  // Cập nhật sản phẩm vào giỏ hàng
  const updateQuantity = (id, newQuantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, quantity: newQuantity },
    });
  };
  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };
  return (
    <CartContext.Provider
      value={{
        isCartOpen,
        openCart,
        closeCart,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

//  CartContext có tích hợp lưu + đọc từ localStorage, vừa tránh nháy trang, vừa không mất khi reload.
// import React, { createContext, useContext, useReducer, useState, useEffect } from "react";

// // 1. Tạo context
// const CartContext = createContext();

// // 🎯 Reducer quản lý logic thêm / sửa / xoá sản phẩm
// const cartReducer = (state, action) => {
//   switch (action.type) {
//     case "ADD_TO_CART": {
//       const product = action.payload;
//       const existingItem = state.find((item) => item.id === product.id);
//       if (existingItem) {
//         // Nếu đã có sản phẩm → tăng số lượng
//         return state.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       } else {
//         // Nếu chưa có → thêm mới
//         return [...state, { ...product, quantity: 1 }];
//       }
//     }
//     case "REMOVE_FROM_CART": {
//       // Xóa sản phẩm khỏi giỏ hàng
//       return state.filter((item) => item.id !== action.payload);
//     }
//     case "UPDATE_QUANTITY": {
//       const { id, quantity } = action.payload;
//       // Cập nhật số lượng sản phẩm
//       return state.map((item) =>
//         item.id === id ? { ...item, quantity } : item
//       );
//     }
//     case "CLEAR_CART":
//       return [];
//     default:
//       return state;
//   }
// };

// // 2. Provider bao bọc toàn app
// export const CartProvider = ({ children }) => {
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // ✅ Lấy dữ liệu từ localStorage khi khởi tạo
//   const initialCart = () => {
//     const savedCart = localStorage.getItem("cartItems");
//     return savedCart ? JSON.parse(savedCart) : [];
//   };

//   const [cartItems, dispatch] = useReducer(cartReducer, [], initialCart);

//   // ✅ Lưu vào localStorage mỗi khi giỏ hàng thay đổi
//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(cartItems));
//   }, [cartItems]);

//   const openCart = () => setIsCartOpen(true);
//   const closeCart = () => setIsCartOpen(false);

//   // ✅ Hàm thêm sản phẩm
//   const addToCart = (product) => {
//     dispatch({ type: "ADD_TO_CART", payload: product });
//   };

//   // Xóa sản phẩm khỏi giỏ hàng
//   const removeFromCart = (id) => {
//     dispatch({ type: "REMOVE_FROM_CART", payload: id });
//   };

//   // Cập nhật sản phẩm vào giỏ hàng
//   const updateQuantity = (id, newQuantity) => {
//     dispatch({
//       type: "UPDATE_QUANTITY",
//       payload: { id, quantity: newQuantity },
//     });
//   };

//   const clearCart = () => {
//     dispatch({ type: "CLEAR_CART" });
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         isCartOpen,
//         openCart,
//         closeCart,
//         cartItems,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

import React, { useEffect, useState } from "react";
import { ProductsListApi } from "../../api/ProductsListApi";
import Product from "./Product";

function ProductsList() {
  const [productsList, setProductsList] = useState([]);
  useEffect(() => {
    ProductsListApi()
      .then((res) => setProductsList(res.data))
      .catch((err) => console.error("Lỗi khi gọi API:", err));
  }, []);
  return (
    <section id="home">
      <div className="container">
        <div className="home_content">
          {productsList.map((item) => (
            <Product key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsList;

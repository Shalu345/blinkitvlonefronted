


// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import ProductCard from "../Component/productcard";

// const ProductsPage = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async () => {
//     const res = await API.get("/products");
    
//     console.log(res)
//     setProducts(res.data);
//   };

//   return (
//     <div>
//       <h2>Products</h2>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {products?.map((p) => (
            
//           <ProductCard key={p.id} product={p} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;

import React, { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../Component/productcard";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    console.log(res);
    setProducts(res.data);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Products</h2>
      
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {products?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;





// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import AdminProductCard from "../component/AdminProductCard"; // path check

// const AdminPanel = () => {
//   const [products, setProducts] = useState([]);
//   const [orders, setOrders] = useState([]);

//   // Form state
//   const [showForm, setShowForm] = useState(false);
//   const [productData, setProductData] = useState({
//     name: "",
//     price: "",
//     image: "",
//   });

//   // Fetch products
//   const fetchProducts = async () => {
//     try {
//       const res = await API.get("/products");
//       console.log("adminpannel",res)
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Error fetching products:", err);
//     }
//   };

//   // Fetch orders
//   const fetchOrders = async () => {
//     try {
//       const res = await API.get("/orders", {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       });
//       setOrders(res.data);
//     } catch (err) {
//       console.error("Error fetching orders:", err);
//     }
//   };

//   // Add Product function
//   const addProduct = async (e) => {
//     e.preventDefault();
//     const { name, price, image } = productData;

//     if (!name || !price) return alert("Name and price are required");

//     try {
//       await API.post("/products", {
//         name,
//         price: parseFloat(price),
//         image: image || "",
//       });
//       alert("Product added!");
//       setShowForm(false);
//       setProductData({ name: "", price: "", image: "" });
//       fetchProducts();
//     } catch (err) {
//       console.error(err);
//       alert("Error adding product");
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchOrders();
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Admin Panel</h2>

//       <h3>
//         Products
//         <button
//           onClick={() => setShowForm(true)}
//           style={{
//             marginLeft: "20px",
//             padding: "5px 10px",
//             backgroundColor: "#0aad0a",
//             color: "#fff",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Add Product
//         </button>
//       </h3>

//       {/* ✅ Modal Popup Form */}
//       {showForm && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 1000,
//           }}
//           onClick={() => setShowForm(false)} // Close on background click
//         >
//           <form
//             onSubmit={addProduct}
//             style={{
//               backgroundColor: "#fff",
//               padding: "20px",
//               borderRadius: "8px",
//               minWidth: "300px",
//               display: "flex",
//               flexDirection: "column",
//               gap: "10px",
//               zIndex: 1001,
//             }}
//             onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside form
//           >
//             <h3>Add New Product</h3>
//             <input
//               type="text"
//               placeholder="Product Name"
//               value={productData.name}
//               onChange={(e) =>
//                 setProductData({ ...productData, name: e.target.value })
//               }
//               required
//             />
//             <input
//               type="number"
//               placeholder="Price"
//               value={productData.price}
//               onChange={(e) =>
//                 setProductData({ ...productData, price: e.target.value })
//               }
//               required
//             />
//             <input
//               type="text"
//               placeholder="Image URL (optional)"
//               value={productData.image}
//               onChange={(e) =>
//                 setProductData({ ...productData, image: e.target.value })
//               }
//             />
//             <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
//               <button
//                 type="submit"
//                 style={{
//                   padding: "5px 10px",
//                   backgroundColor: "#0aad0a",
//                   color: "#fff",
//                   border: "none",
//                   cursor: "pointer",
//                 }}
//               >
//                 Submit
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 style={{
//                   padding: "5px 10px",
//                   backgroundColor: "#aaa",
//                   color: "#fff",
//                   border: "none",
//                   cursor: "pointer",
//                 }}
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
//         {products.map((p) => (
//           <AdminProductCard
//             key={p.id}
//             product={p}
//             refreshProducts={fetchProducts}
//           />
//         ))}
//       </div>

//       <h3 style={{ marginTop: "40px" }}>Orders</h3>
//       {/* <div>
//         {orders.length === 0 && <p>No orders yet</p>}
//         {orders?.map((o) => (
//           <div
//             key={o?.id}
//             style={{
//               border: "1px solid #ddd",
//               padding: "10px",
//               marginBottom: "10px",
//             }}
//           >
//             <p>
//               <strong>Order {o?.id}</strong> - Total: ₹{o?.total_amount}
//             </p>
//             <p>Items:</p>
//             <ul>
//               {o?.items?.map((item) => (
//                 <li key={item.product_id}>
//                   {item.product_name} x {item.quantity} - ₹{item.price}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div> */}
//       <div>
//   {orders.length === 0 && <p>No orders yet</p>}

//   {orders?.map((o) => (
//     <div
//       key={o?.id}
//       style={{
//         border: "1px solid #ddd",
//         padding: "10px",
//         marginBottom: "10px",
//       }}
//     >
//       <p>
//         <strong>Order #{o?.id}</strong> - 
//         Total: ₹{Number(o?.total_amount || 0).toFixed(2)}
//       </p>

//       <p>Items:</p>

//  <ul>
//   {o?.items && o.items.length > 0 ? (
//     o.items.map((item) => (
//       <li key={item.product_id + Math.random()}>
//         {/* {item.product_name} × {item.quantity} - ₹{item.price} */}
//         {item.product_name} (Qty: {item.quantity}) - ₹{item.price}

//       </li>
//     ))
//   ) : (
//     <li>No items</li>
//   )}
// </ul>
//     </div>
//   ))}
// </div>

//     </div>
//   );
// };

// export default AdminPanel;



import React, { useEffect, useState } from "react";
import API from "../services/api";
import AdminProductCard from "../Component/AdminProductCard";

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [productData, setProductData] = useState({
    name: "",
    price: "",
    image: "",
  });

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    const { name, price, image } = productData;
    if (!name || !price) return alert("Name and price required");

    try {
      await API.post("/products", {
        name,
        price: parseFloat(price),
        image: image || "",
      });
      setShowForm(false);
      setProductData({ name: "", price: "", image: "" });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Panel</h2>

      {/* Products Section */}
      <div style={styles.sectionHeader}>
        <h3>Products</h3>
        <button style={styles.addBtn} onClick={() => setShowForm(true)}>
          + Add Product
        </button>
      </div>

      {/* Product Grid */}
      <div style={styles.grid}>
        {products.map((p) => (
          <AdminProductCard
            key={p.id}
            product={p}
            refreshProducts={fetchProducts}
          />
        ))}
      </div>

      {/* Orders Section */}
      <h3 style={{ marginTop: "40px" }}>Orders</h3>

      {orders.length === 0 && <p>No orders yet</p>}

      <div style={styles.orderGrid}>
        {orders.map((o) => (
          <div key={o.id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <strong>Order #{o.id}</strong>
              <span>₹{Number(o.total_amount).toFixed(2)}</span>
            </div>

            <div style={{ marginTop: "10px" }}>
              {o.items && o.items.length > 0 ? (
                o.items.map((item, index) => (
                  <div key={index} style={styles.itemRow}>
                    <span>
                      {item.product_name} (Qty: {item.quantity})
                    </span>
                    <span>₹{item.price}</span>
                  </div>
                ))
              ) : (
                <p>No items</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div style={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <form
            onSubmit={addProduct}
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Add Product</h3>

            <input
              type="text"
              placeholder="Product Name"
              value={productData.name}
              onChange={(e) =>
                setProductData({ ...productData, name: e.target.value })
              }
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Price"
              value={productData.price}
              onChange={(e) =>
                setProductData({ ...productData, price: e.target.value })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Image URL"
              value={productData.image}
              onChange={(e) =>
                setProductData({ ...productData, image: e.target.value })
              }
              style={styles.input}
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={styles.submitBtn}>
                Submit
              </button>
              <button
                type="button"
                style={styles.cancelBtn}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "auto",
    padding: "20px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addBtn: {
    background: "#0aad0a",
    color: "#fff",
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  orderGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  orderCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #eee",
    paddingBottom: "5px",
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "6px",
    fontSize: "14px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  submitBtn: {
    flex: 1,
    background: "#0aad0a",
    color: "#fff",
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  cancelBtn: {
    flex: 1,
    background: "#aaa",
    color: "#fff",
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AdminPanel;

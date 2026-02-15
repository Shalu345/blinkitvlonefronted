


import React, { useEffect, useState } from "react";
import API from "../services/api";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Calculate total dynamically
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Fetch cart
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Remove item
  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  // Update quantity
  const updateQuantity = async (id, qty) => {
    if (qty < 1) return;
    try {
      await API.put(`/cart/${id}`, { quantity: qty });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle manual input
  const handleQtyChange = (id, value) => {
    const qty = parseInt(value);
    if (isNaN(qty) || qty < 1) return;
    updateQuantity(id, qty);
  };

  // ✅ Place order
const placeOrder = async () => {
  const token = localStorage.getItem("token");
  console.log("Token in placeOrder:", token); // ✅ get token
  if (!token) return alert("Please login first!");
  if (cart.length === 0) return alert("Your cart is empty!");

  setLoading(true);
  try {
    const res = await API.post(
      "/orders",
      { items: cart },
      { headers: { Authorization: `Bearer ${token}` } } // ✅ send token
    );

    console.log("Order response:", res.data);
    alert("Order placed successfully! 🎉");

    // Clear cart
    await API.delete("/cart/clear", {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchCart(); // refresh cart
  } catch (err) {
    console.error(err);
    if (err.response && err.response.status === 401) {
      alert("Unauthorized! Please login again.");
      localStorage.removeItem("token"); // force login
    } else {
      alert("Error placing order. Try again.");
    }
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchCart();
  }, []);

  if (cart.length === 0) return <h2 style={{ padding: "20px" }}>Your cart is empty 😞</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ marginBottom: "20px" }}>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "8px",
            marginBottom: "10px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <div>
            <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>{item.name}</p>
            <p style={{ margin: 0 }}>₹{item.price}</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => handleQtyChange(item.id, e.target.value)}
              style={{ width: "50px", textAlign: "center" }}
            />
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            <button onClick={() => removeItem(item.id)} style={{ backgroundColor: "#ff4d4f", color: "#fff" }}>Remove</button>
          </div>
        </div>
      ))}

      <h3 style={{ marginTop: "20px", textAlign: "right" }}>Total: ₹{total}</h3>

      <div style={{ textAlign: "right", marginTop: "20px" }}>
        <button onClick={placeOrder} disabled={loading} style={{ backgroundColor: "#0aad0a", color: "#fff", padding: "10px 20px" }}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default CartPage;

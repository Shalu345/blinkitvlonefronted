import React from "react";
import API from "../services/api";

const ProductCard = ({ product, refreshCart }) => {
   console.log("Product Image URL:", product.image);
  // const handleAddToCart = async () => {
  //   try {
  //     await API.post("/cart", {
  //       product_id: product.id,
  //       quantity: 1,
  //     });
  //     alert("Added to cart");
  //     if (refreshCart) refreshCart();
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error adding to cart");
  //   }
  // };
const handleAddToCart = async () => {
  if (!product.stock || product.stock <= 0) {
    alert("Out of stock");
    console.log(product.image);

    return;
  }

  try {
    await API.post("/cart", {
      product_id: product.id,
      quantity: 1,
    });
    alert("Added to cart");
    if (refreshCart) refreshCart();
  } catch (err) {
    console.error(err);
    alert("Error adding to cart");
  }
};

  return (
    <div style={styles.card}>
     
    <img
  src={
    product.image && product.image.trim() !== ""
      ? product.image
      : `https://picsum.photos/400/300?random=${product.id}`
  }
  alt={product.name}
  style={styles.image}
  onError={(e) => {
    e.target.src = `https://picsum.photos/400/300?random=${product.id}`;
  }}
/>
      <h4>{product.name}</h4>
      <p>₹ {product.price}</p>
      <button style={styles.button} onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    width: "180px",
    textAlign: "center",
  },
  image: { width: "100%", height: "120px", objectFit: "cover" },
  button: { backgroundColor: "#0aad0a", color: "#fff", border: "none", padding: "6px 12px", cursor: "pointer" },
};

export default ProductCard;


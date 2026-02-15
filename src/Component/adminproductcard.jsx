


import React from "react";
import API from "../services/api";

const fallbackImages = [
  "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1585238342028-4c0c8e6f5b9f?auto=format&fit=crop&w=400&q=60"
];

const AdminProductCard = ({ product, refreshProducts }) => {

  const deleteProduct = async () => {
    if (window.confirm("Delete this product?")) {
      try {
        await API.delete(`/products/${product.id}`);
        refreshProducts();
      } catch (err) {
        alert("Error deleting product");
      }
    }
  };

  const editProduct = async () => {
    const name = prompt("New product name:", product.name);
    const price = prompt("New price:", product.price);

    if (name && price) {
      try {
        await API.put(`/products/${product.id}`, {
          name,
          price: parseFloat(price),
        });
        refreshProducts();
      } catch (err) {
        alert("Error updating product");
      }
    }
  };

  return (
    <div style={styles.card}>
      <img
        src={
          product.image && product.image.trim() !== ""
            ? product.image
            : fallbackImages[product.id % fallbackImages.length]
        }
        alt={product.name}
        style={styles.image}
        onError={(e) => {
          e.target.src =
            fallbackImages[product.id % fallbackImages.length];
        }}
      />

      <div style={styles.content}>
        <h4 style={styles.title}>{product.name}</h4>
        <p style={styles.price}>₹ {Number(product.price).toFixed(2)}</p>

        <div style={styles.buttonContainer}>
          <button style={styles.edit} onClick={editProduct}>
            Edit
          </button>
          <button style={styles.delete} onClick={deleteProduct}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    width: "220px",
    borderRadius: "16px",
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "0.3s",
    cursor: "pointer",
  },
  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
  },
  content: {
    padding: "15px",
    textAlign: "center",
  },
  title: {
    margin: "5px 0",
  },
  price: {
    fontWeight: "bold",
    color: "#0aad0a",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
  },
  edit: {
    backgroundColor: "#f0ad4e",
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  delete: {
    backgroundColor: "#d9534f",
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default AdminProductCard;

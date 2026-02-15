

import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={{ color: "white" }}>Blinkit Clone</h2>
      <div>
        <Link style={styles.link} to="/">Products</Link>
        <Link style={styles.link} to="/cart">Cart</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/admin">Admin</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#0aad0a",
      fontSize: "20px",
  },
  link: {
    
    color: "white",
       margintop: "45px",
    marginLeft: "15px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "20px",
  },
};

export default Navbar;

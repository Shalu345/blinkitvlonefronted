


// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Pages
// import ProductsPage from "./pages/productpage.jsx";
// import CartPage from "./pages/cartpage.jsx";
// import LoginPage from "./pages/loginpage.jsx";
// import AdminPanel from "./pages/Adminpanel.jsx";
// import PrivateRoute from "./Component/privateroute.jsx";
// // Components
// import Navbar from "./component/navbar.jsx";

// function App() {
//   return (
//     <Router>
//       {/* <Navbar /> */}

//       <Routes>
//            <Route
//           path="/"
//           element={
//             <PrivateRoute>
//               <LoginPage />
//             </PrivateRoute>
//           }
//         />
        
//         <Route path="/product" element={<ProductsPage />} />
//           <Route path="/cart" element={ <Navbar />} />
//         <Route path="/cart" element={<CartPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/admin" element={<AdminPanel />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// // Pages
// import ProductsPage from "./pages/productpage.jsx";
// import CartPage from "./pages/cartpage.jsx";
// import LoginPage from "./pages/loginpage.jsx";
// import AdminPanel from "./pages/Adminpanel.jsx";

// // Components
// import Navbar from "./component/navbar.jsx";
// import PrivateRoute from "./Component/privateroute.jsx";

// function App() {
  

//   return (
//     <Router>
//       <Routes>
//         {/* Public route: Login */}
//         <Route
//           path="/login"
//           element={token ? <Navigate to="/" /> : <LoginPage />}
//         />

//         {/* Protected routes */}
//         <Route
//           path="/"
//           element={
//             <PrivateRoute>
//               <>
//                 <Navbar />
//                 <ProductsPage />
//               </>
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/product"
//           element={
//             <PrivateRoute>
//               <>
//                 <Navbar />
//                 <ProductsPage />
//               </>
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/cart"
//           element={
//             <PrivateRoute>
//               <>
//                 <Navbar />
//                 <CartPage />
//               </>
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/admin"
//           element={
//             <PrivateRoute>
//               <>
//                 <Navbar />
//                 <AdminPanel />
//               </>
//             </PrivateRoute>
//           }
//         />

//         {/* Redirect unknown routes */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import ProductsPage from "./pages/productpage.jsx";
import CartPage from "./pages/cartpage.jsx";
import LoginPage from "./pages/loginpage.jsx";
import AdminPanel from "./pages/Adminpanel.jsx";

// Components
import Navbar from "./component/navbar.jsx";
import PrivateRoute from "./Component/privateroute.jsx";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Home */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <ProductsPage />
              </>
            </PrivateRoute>
          }
        />

        {/* Protected Products */}
        <Route
          path="/product"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <ProductsPage />
              </>
            </PrivateRoute>
          }
        />

        {/* Protected Cart */}
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <CartPage />
              </>
            </PrivateRoute>
          }
        />

        {/* Protected Admin */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <AdminPanel />
              </>
            </PrivateRoute>
          }
        />

        {/* Unknown Route Redirect */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;

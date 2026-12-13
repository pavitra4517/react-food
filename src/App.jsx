
import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";

import "./App.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const cartItems = useSelector(
    state => state.cart
  );

  // Total quantity of all products
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

          <div className="company-logo">
            <h1>
              Freshora<span>.</span>
            </h1>
          </div>

          {/* Navigation Menu */}
          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </Link>

            <Link to="/veg" className="nav-link">
              <span className="nav-icon">🥦</span>
              <span>Vegetables</span>
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              <span>Meat & Seafood</span>
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About</span>
            </Link>

            <Link to="/cart" className="nav-link">
              <span className="nav-icon">🛒</span>
              <span>My Basket</span>

              <span className="cart-count">
                {totalItems}
              </span>
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/aboutus" element={<AboutUs />} />

            <Route path="/cart" element={<Cart />} />

          </Routes>

        </main>

        {/* One Toast Container for the application */}
        <ToastContainer
          position="bottom-right"
          autoClose={2000}
          theme="colored"
        />

      </div>

    </BrowserRouter>
  );
}

export default App;

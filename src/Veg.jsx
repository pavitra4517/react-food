
import React from "react";
import "./Veg.css";

import { useDispatch, useSelector } from "react-redux";
import { addToCart, incrementQuantity, decrementQuantity } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function Veg() {

  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart);

  const vegetables = [
    { id: 1, name: "Tomato", price: 30, weight: "500 g", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400" },
    { id: 2, name: "Potato", price: 25, weight: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" },
    { id: 3, name: "Onion", price: 35, weight: "1 kg", image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400" },
    { id: 4, name: "Carrot", price: 40, weight: "500 g", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400" },
    { id: 5, name: "Broccoli", price: 60, weight: "500 g", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400" },
    { id: 6, name: "Cabbage", price: 30, weight: "1 pc", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400" },
    { id: 7, name: "Cauliflower", price: 40, weight: "1 pc", image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400" },
    { id: 8, name: "Capsicum", price: 45, weight: "500 g", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400" },
    { id: 9, name: "Green Chilli", price: 20, weight: "100 g", image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=400" },
    { id: 10, name: "Cucumber", price: 30, weight: "500 g", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400" },
    { id: 11, name: "Spinach", price: 25, weight: "1 bunch", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400" },
    { id: 12, name: "Beetroot", price: 35, weight: "500 g", image: "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400" },
    { id: 13, name: "Brinjal", price: 35, weight: "500 g", image: "https://images.unsplash.com/photo-1605197378540-10ebaf6999e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 14, name: "Lady Finger", price: 40, weight: "500 g", image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400" },
    { id: 15, name: "Pumpkin", price: 30, weight: "500 g", image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400" },
    { id: 16, name: "Radish", price: 25, weight: "500 g", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400" },
    { id: 17, name: "Sweet Corn", price: 45, weight: "2 pcs", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400" },
    { id: 18, name: "Green Peas", price: 50, weight: "500 g", image: "https://images.unsplash.com/photo-1690023603728-f4fc93cf56c9?w=400" },
    { id: 19, name: "Garlic", price: 40, weight: "250 g", image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400" },
    { id: 20, name: "Ginger", price: 35, weight: "250 g", image: "https://images.unsplash.com/photo-1774125364904-de15e430e8f6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
  ];

  // Get product quantity from Redux cart
  const getQuantity = (id) => {
    const product = cartItems.find(item => item.id === id);
    return product ? product.quantity : 0;
  };

  // Add product
  const handleAdd = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  // Increase quantity
  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  
// Decrease quantity and show removal notification
  const handleDecrement = (id) => {

  const currentQuantity = getQuantity(id);

  dispatch(decrementQuantity(id));

  if (currentQuantity === 1) {
    toast.info("Product removed from cart!");
  }

};

  return (
    <div className="veg-container">

      <ToastContainer position="bottom-right" autoClose={2000} />

      <div className="veg-heading">
        <h1>🥦 Fresh Vegetables</h1>
        <p>Fresh vegetables delivered to your doorstep</p>
      </div>

      <div className="veg-grid">

        {vegetables.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="fresh-badge">Fresh</span>
            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>
              <p>{item.weight}</p>

              <div className="veg-footer">

                <h3>₹{item.price}</h3>

                {getQuantity(item.id) === 0 ? (

                  <button
                    className="add-btn"
                    onClick={() => handleAdd(item)}
                  >
                    Add +
                  </button>

                ) : (

                  <div className="quantity-control">

                    <button onClick={() => handleDecrement(item.id)}>
                      -
                    </button>

                    <span>{getQuantity(item.id)}</span>

                    <button onClick={() => handleIncrement(item.id)}>
                      +
                    </button>

                  </div>

                )}

              </div>
            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default Veg;

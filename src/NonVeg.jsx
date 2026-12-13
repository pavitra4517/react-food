
import React from "react";
import "./NonVeg.css";

import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  incrementQuantity,
  decrementQuantity
} from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart);

  // Non-Veg Products - Original images and details
  const products = [
    { id: 101, name: "Fresh Chicken Curry Cut", price: 180, oldPrice: 220, weight: "500 g", image: "https://media.istockphoto.com/id/1807861751/photo/chicken-breast-fillets-in-a-frying-pan.jpg?s=612x612&w=0&k=20&c=zeBwUPfxvP3fKpYqvQ1Gfa4qa97WW4KHPlSt_-InJa4=" },

    { id: 102, name: "Chicken Breast Boneless", price: 240, oldPrice: 280, weight: "500 g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=60" },

    { id: 103, name: "Chicken Drumsticks", price: 210, oldPrice: 250, weight: "500 g", image: "https://media.istockphoto.com/id/1322432988/photo/raw-chicken-cuts-without-skin.webp?a=1&b=1&s=612x612&w=0&k=20&c=itrU0ikHzT9YQD_0q9quf-OC_mKm5dFb9OvnBAdZWS8=" },

    { id: 104, name: "Chicken Wings", price: 190, oldPrice: 230, weight: "500 g", image: "https://media.istockphoto.com/id/489516996/photo/raw-chicken-wings-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=iTQUfKof6PWlD5K-JAePit_rG6zRvAoQLYXZw-tW8Oc=" },

    { id: 105, name: "Whole Chicken", price: 320, oldPrice: 370, weight: "1 kg", image: "https://media.istockphoto.com/id/1282866808/photo/fresh-raw-chicken.webp?a=1&b=1&s=612x612&w=0&k=20&c=dlWfex2BTx7vmQtz3DIp3lGH-M9ql8Gl4wuHVglhxrs=" },

    { id: 106, name: "Fresh Mutton Curry Cut", price: 450, oldPrice: 500, weight: "500 g", image: "https://media.istockphoto.com/id/2159308993/photo/assortment-of-lamb-prime-cuts.webp?a=1&b=1&s=612x612&w=0&k=20&c=LviwxR8Ni3B6sJZD7edPPZfJo0kDpm5kySOPZ9WCABE=" },

    { id: 107, name: "Mutton Boneless", price: 520, oldPrice: 580, weight: "500 g", image: "https://images.unsplash.com/photo-1751347999317-a0ed6f471cb3?w=500&auto=format&fit=crop&q=60" },

    { id: 108, name: "Mutton Chops", price: 480, oldPrice: 540, weight: "500 g", image: "https://images.unsplash.com/photo-1595356161904-6708c97be89c?w=500&auto=format&fit=crop&q=60" },

    { id: 109, name: "Fresh Rohu Fish", price: 180, oldPrice: 220, weight: "500 g", image: "https://plus.unsplash.com/premium_photo-1675864033915-9a677ea3c515?w=500&auto=format&fit=crop&q=60" },

    { id: 110, name: "Fresh Salmon", price: 350, oldPrice: 400, weight: "250 g", image: "https://images.unsplash.com/photo-1499125562588-29fb8a56b5d5?w=500&auto=format&fit=crop&q=60" },

    { id: 111, name: "Prawns Medium", price: 280, oldPrice: 320, weight: "250 g", image: "https://images.unsplash.com/photo-1504309250229-4f08315f3b5c?w=500&auto=format&fit=crop&q=60" },

    { id: 112, name: "Tiger Prawns", price: 390, oldPrice: 450, weight: "250 g", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },

    { id: 113, name: "Fresh Crab", price: 300, oldPrice: 350, weight: "500 g", image: "https://images.unsplash.com/photo-1553659971-f01207815844?w=500&auto=format&fit=crop&q=60" },

    { id: 114, name: "Squid Rings", price: 260, oldPrice: 300, weight: "250 g", image: "https://images.unsplash.com/photo-1616616839679-eec174e9d429?w=500&auto=format&fit=crop&q=60" },

    { id: 115, name: "Fresh Sardines", price: 150, oldPrice: 180, weight: "500 g", image: "https://images.unsplash.com/photo-1655303717487-1a741e38fe3c?w=500&auto=format&fit=crop&q=60" },

    { id: 116, name: "Country Chicken", price: 380, oldPrice: 430, weight: "500 g", image: "https://media.istockphoto.com/id/2297974482/photo/raw-whole-chickens-hanging-at-a-street-vendor-market-stall-fresh-poultry-for-sale.webp?a=1&b=1&s=612x612&w=0&k=20&c=51eREjaFr5H0x3qzqSqAi_u5dr9-vNR1utIFEB6Cn3s=" },

    { id: 117, name: "Duck Meat", price: 350, oldPrice: 400, weight: "500 g", image: "https://images.unsplash.com/photo-1628497622880-896ed64d6034?w=500&auto=format&fit=crop&q=60" },

    { id: 118, name: "Chicken Liver", price: 120, oldPrice: 150, weight: "250 g", image: "https://media.istockphoto.com/id/1266413084/photo/fresh-chicken-liver-on-a-cutting-board-with-cooking-ingredients.webp?a=1&b=1&s=612x612&w=0&k=20&c=8vWkVTcsEAAaOYxZyqfM0vT5w5yUyzNh_hho4cezIBc=" },

    { id: 119, name: "Chicken Keema", price: 200, oldPrice: 240, weight: "500 g", image: "https://plus.unsplash.com/premium_photo-1670165805113-ea4b7cf7b296?w=500&auto=format&fit=crop&q=60" },

    { id: 120, name: "Fish Fillet", price: 250, oldPrice: 300, weight: "250 g", image: "https://media.istockphoto.com/id/914601894/photo/fresh-fish-fillet-on-wooden-board.webp?a=1&b=1&s=612x612&w=0&k=20&c=2FMAdwoAjuT9cswb126fhFInbvla-WE4ePxvjzty9tI=" }
  ];

  // Get quantity from Redux cart
  const getQuantity = (id) => {
    const product = cartItems.find(item => item.id === id);
    return product ? product.quantity : 0;
  };

  // Add product to cart
  const handleAdd = (item) => {
    dispatch(
      addToCart({
        ...item,
        category: "Non-Veg"
      })
    );

    toast.success(`${item.name} added to cart!`);
  };

  // Increase quantity
  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  // Decrease quantity
  const handleDecrement = (id) => {
    const currentQuantity = getQuantity(id);

    dispatch(decrementQuantity(id));

    if (currentQuantity === 1) {
      toast.info("Product removed from cart!");
    }
  };

  return (
    <div className="nonveg-container">

      <ToastContainer
        position="bottom-right"
        autoClose={2000}
      />

      <div className="nonveg-heading">
        <h1>🍗 Fresh Non-Veg Products</h1>
        <p>Fresh meat and seafood delivered to your doorstep</p>
      </div>

      <div className="nonveg-grid">

        {products.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image">

              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/300x200?text=Product";
                }}
              />

              <span className="discount">
                {Math.round(
                  (1 - item.price / item.oldPrice) * 100
                )}% OFF
              </span>

              <span className="fresh-badge">
                Fresh
              </span>

            </div>

            <div className="nonveg-details">

              <h3>{item.name}</h3>

              <p className="weight">{item.weight}</p>

              <div className="price-section">

                <span className="price">
                  ₹{item.price}
                </span>

                <span className="old-price">
                  ₹{item.oldPrice}
                </span>

              </div>

              {/* ADD button and quantity selector */}

              {getQuantity(item.id) === 0 ? (

                <button
                  type="button"
                  className="add-button"
                  onClick={() => handleAdd(item)}
                >
                  Add +
                </button>

              ) : (

                <div className="quantity-control">

                  <button
                    type="button"
                    onClick={() => handleDecrement(item.id)}
                  >
                    −
                  </button>

                  <span>{getQuantity(item.id)}</span>

                  <button
                    type="button"
                    onClick={() => handleIncrement(item.id)}
                  >
                    +
                  </button>

                </div>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;

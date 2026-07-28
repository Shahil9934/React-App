import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../store/cartSlice";


function Cart() {
    const dispatch = useDispatch()
  const items = useSelector((state) => state.cart);

  const removeHandler = (id) => {
    dispatch(remove(id))
  }

  

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <h3 className="empty-cart">Your cart is empty 🛒</h3>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-details">
                <h3>{item.title}</h3>

                <p className="category">{item.category}</p>

                <p className="price">${item.price}</p>
                <p>
               <strong>Quantity:</strong> {item.quantity}
                </p>

                <button className="remove-btn" onClick={() => removeHandler(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
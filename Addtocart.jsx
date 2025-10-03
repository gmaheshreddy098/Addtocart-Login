import React from 'react'
import { useState } from 'react'

const Addtocart = () => {
const [cart, setCart] = useState([]);

  const products = ["Apple", "Banana", "Mango", "Orange", "Pineapple", "Grapes", "Strawberry", "Watermelon", "Peach", "Cherry", "Kiwi", "Papaya", "Lemon", "Coconut", "Avocado"];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };


  return (
        <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      {products.map((item, index) => {
        return (
          <div key={index}>
            {item}{" "}
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        );
      })}

      <h2>Cart Items</h2>
      {cart.length === 0 ? <p>No items in cart</p> : 
        cart.map((item, index) => <li key={index}>{item}</li>)}
      <p>Total items in cart: {cart.length}</p>
    </div>
  );
}

export default Addtocart

import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import { addToStoredCart, getStoreCart, removeFromCart } from "../../utilities/local";
import Cart from "../Cart/cart";


const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  const [cart, setCart] = useState([]);

  //useEffect

  useEffect(() => {
    const storedcartIds = getStoreCart();
    const storedCart =[];
    for (const id of storedcartIds){
      
    const cartBottle = bottles.find(bottle => bottle.id === Number(id));

    if (cartBottle){
      storedCart.push(cartBottle);
    }
  }
  setCart(storedCart);
  
}, [bottles]);

  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);

    addToStoredCart(bottle.id);
  };

  const handleRemoveFromCart = (id) =>{
    console.log('remove item from the cart',id);  

    const remainingCart = cart.filter(bottle => bottle.id !== id)
    setCart(remainingCart);
    removeFromCart (id);
  }

  return (
    <div>
    <div className="bottles-header">
      <p>
        <strong>Bottles Avaiable : </strong>
        {bottles.length}
      </p>
      <p>
      <strong>Add to Cart : </strong>
        {cart.length}
      </p>
      </div>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart> 
      <div className="bottles-container">
      {bottles.map((bottle) => (
        <Bottle
          key={bottle.id}
          handleAddToCart={handleAddToCart}
          bottle={bottle}
        />
      ))}
    </div>
    </div>
  );
};

export default Bottles;

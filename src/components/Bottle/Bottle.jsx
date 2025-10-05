import React from 'react';
import './Bottle.css';

const Bottle = ({ bottle,handleAddToCart }) => {
    const {weight}=bottle;
    return (
        <div className="bottle-card">
            <img src={bottle.img} alt={bottle.name} />
            <h3>{bottle.name}</h3>
            <p><strong>Brand:</strong> {bottle.brand}</p>
            <p><strong>Capacity:</strong> {bottle.capacity}</p>
            <p><strong>Price:</strong> {bottle.price}৳</p>
            <p> <strong>Weight:</strong>  {weight}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button> 
        </div>
    );
};

export default Bottle;

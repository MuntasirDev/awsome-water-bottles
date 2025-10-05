const getCartFromLocalStorage = () => {
  const storedCartString = localStorage.getItem('cart');
  if (storedCartString) {
    return JSON.parse(storedCartString);
  }
  return [];
};

const saveCartToLocalStorage = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

const addItemToCartLocalStorage = (id) => {
  const cart = getCartFromLocalStorage();

  // duplicate check
  if (!cart.includes(id)) {
    cart.push(id);
    saveCartToLocalStorage(cart);
  }
};

const removeFromLocalStorage =id => {
  const storedCart = getCartFromLocalStorage();
  const remainingcart = storedCart.filter(storedId => storedId !== id);
  saveCartToLocalStorage(remainingcart);
}

export {
  getCartFromLocalStorage as getStoreCart,
  addItemToCartLocalStorage as addToStoredCart,
  removeFromLocalStorage as removeFromCart
};

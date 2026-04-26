import { createContext, useContext, useState } from 'react';

const Store = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find(x => x._id === product._id);
    if (exist) {
      setCart(cart.map(x => x._id === product._id ? { ...x, qty: (x.qty || 1) + 1 } : x));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <Store.Provider value={{ cart, addToCart }}>
      {children}
    </Store.Provider>
  );
};

export const useStore = () => useContext(Store);
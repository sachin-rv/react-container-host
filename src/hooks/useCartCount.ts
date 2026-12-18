import { useEffect, useState } from 'react';

const CART_KEY = 'shop-cart';
const CART_UPDATED_EVENT = 'shop:cart-updated';

const getCartCount = () => {
  try {
    const items = JSON.parse(
      localStorage.getItem(CART_KEY) || '[]'
    );

    return items.reduce(
      (total: number, item: any) =>
        total + item.quantity,
      0
    );
  } catch {
    return 0;
  }
};

const useCartCount = () => {
  const [cartCount, setCartCount] = useState(
    getCartCount
  );

  useEffect(() => {
    const handleCartUpdate = () => {
      setCartCount(getCartCount());
    };

    window.addEventListener(
      CART_UPDATED_EVENT,
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        CART_UPDATED_EVENT,
        handleCartUpdate
      );
    };
  }, []);

  return cartCount;
};

export default useCartCount;
import {
  CART_EVENTS,
  notifyCartChanged,
} from '@shop/shared-contracts';
import type {
  AddToCartPayload,
  CartItem,
} from '@shop/shared-contracts';

const STORAGE_KEY = 'shop-cart';

function readCart(): CartItem[] {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(items)
  );
}

function publishCart(items: CartItem[]) {
  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  notifyCartChanged({
    items,
    totalItems,
    totalAmount,
  });
}

export function initializeCartIntegration() {

  const handleAddItem = (event: Event) => {
    const { item } =
      (event as CustomEvent<AddToCartPayload>).detail;

    const items = readCart();

    const existing = items.find(
      product => product.id === item.id
    );

    if (existing) {
      existing.quantity += item.quantity;
    } else {
      items.push(item);
    }

    writeCart(items);
    publishCart(items);
  };

  window.addEventListener(
    CART_EVENTS.ADD_ITEM,
    handleAddItem
  );

  publishCart(readCart());

  return () => {
    window.removeEventListener(
      CART_EVENTS.ADD_ITEM,
      handleAddItem
    );
  };
}
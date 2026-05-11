// src/cart/cart.ts

export interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  stock: number;
}

export const getCartItems = (): CartItem[] => {
  return JSON.parse(localStorage.getItem("cart_items") || "[]");
};

// Add this to your cart.ts file
export const getCartCount = (): number => {
  const items = getCartItems();
  
  return items.reduce((total, item) => total + item.quantity, 0);
};

export const addToCart = (product: any) => {
  const cart: CartItem[] = getCartItems();
  
  
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity += 1;
    } else {
      alert("No more stock available!");
      return;
    }
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem("cart_items", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
};

export const removeFromCart = (productId: number) => {
  const cart = getCartItems().filter(item => item.id !== productId);
  localStorage.setItem("cart_items", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
};

export const clearCart = () => {
  localStorage.removeItem("cart_items");
  window.dispatchEvent(new Event("cartUpdated"));
};
import { create } from "zustand";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  subtotal: number;
  itemCount: number;
  toast: {
    message: string;
    type: "success" | "error" | "info";
    visible: boolean;
  };
  showToast: (message: string, type?: "success" | "error" | "info") => void;
  hideToast: () => void;
}

const calculateTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { subtotal, itemCount };
};

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  subtotal: 0,
  itemCount: 0,
  isCartOpen: false,
  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  toast: { message: "", type: "info", visible: false },
  showToast: (message, type = "success") => {
    set({ toast: { message, type, visible: true } });
    setTimeout(() => {
      get().hideToast();
    }, 3000);
  },
  hideToast: () => set({ toast: { ...get().toast, visible: false } }),
  addItem: (product, quantity = 1) => {
    const currentItems = get().items;
    const existingItem = currentItems.find((item) => item.id === product.id);
    let newItems;

    if (existingItem) {
      newItems = currentItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      newItems = [...currentItems, { ...product, quantity }];
    }
    
    set({ 
      items: newItems,
      ...calculateTotals(newItems),
      isCartOpen: true 
    });
  },
  updateQuantity: (id, quantity) => {
    let newItems;
    if (quantity <= 0) {
      newItems = get().items.filter((item) => item.id !== id);
    } else {
      newItems = get().items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    }
    set({ 
      items: newItems,
      ...calculateTotals(newItems)
    });
  },
  removeItem: (id) => {
    const newItems = get().items.filter((item) => item.id !== id);
    set({
      items: newItems,
      ...calculateTotals(newItems)
    });
  },
  clearCart: () => set({ items: [], subtotal: 0, itemCount: 0 }),
}));


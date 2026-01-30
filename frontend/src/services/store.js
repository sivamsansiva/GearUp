// State management for GearUp
const state = {
  customer: JSON.parse(localStorage.getItem('gearup_customer')) || null,
  cart: { items: [], total: 0, item_count: 0, loaded: false },
  products: [],
};

const listeners = new Set();

export const store = {
  getState: () => state,

  setCustomer: (customer) => {
    state.customer = customer;
    if (customer) {
      localStorage.setItem('gearup_customer', JSON.stringify(customer));
    } else {
      localStorage.removeItem('gearup_customer');
    }
    notify();
  },

  setCart: (cart) => {
    state.cart = { ...cart, loaded: true };
    notify();
  },

  setProducts: (products) => {
    state.products = products;
    notify();
  },

  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  logout: () => {
    state.customer = null;
    state.cart = { items: [], total: 0, item_count: 0, loaded: false };
    localStorage.removeItem('gearup_customer');
    notify();
  },
};

function notify() {
  listeners.forEach((listener) => listener(state));
}

const API_BASE_URL = 'http://localhost:8000/api';

// Customer API
export const customerAPI = {
  create: async (customerData) => {
    const response = await fetch(`${API_BASE_URL}/customers/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customerData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.email?.[0] || error.error || 'Failed to create customer');
    }
    return response.json();
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/customers/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Invalid email or password');
    }
    return response.json();
  },

  getByEmail: async (email) => {
    const response = await fetch(`${API_BASE_URL}/customers/?email=${encodeURIComponent(email)}`);
    if (!response.ok) return null;
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/customers/${id}/`);
    if (!response.ok) throw new Error('Customer not found');
    return response.json();
  },
};

// Product API
export const productAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/products/`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}/`);
    if (!response.ok) throw new Error('Product not found');
    return response.json();
  },
};

// Cart API
export const cartAPI = {
  getItems: async (customerId) => {
    const response = await fetch(`${API_BASE_URL}/cart/?customer_id=${customerId}`);
    if (!response.ok) throw new Error('Failed to fetch cart');
    return response.json();
  },

  addItem: async (customerId, productId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/cart/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        customer: parseInt(customerId), 
        product: parseInt(productId), 
        quantity: parseInt(quantity) 
      }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || JSON.stringify(error) || 'Failed to add item to cart');
    }
    return response.json();
  },

  updateItem: async (cartItemId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity }),
    });
    if (!response.ok) throw new Error('Failed to update cart item');
    return response.json();
  },

  removeItem: async (cartItemId) => {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}/`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to remove item from cart');
    return true;
  },
};

// Order API
export const orderAPI = {
  create: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create order');
    }
    return response.json();
  },

  getAll: async (customerId) => {
    const url = customerId 
      ? `${API_BASE_URL}/orders/?customer_id=${customerId}`
      : `${API_BASE_URL}/orders/`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch orders');
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}/`);
    if (!response.ok) throw new Error('Order not found');
    return response.json();
  },
};

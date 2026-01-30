import { cartAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Header } from '../components/Header.js';
import { CartItem } from '../components/CartItem.js';
import { Toast } from '../components/Toast.js';

export function CartPage({ cart, customer }) {
  const headerHtml = Header({
    cartCount: cart.item_count,
    customerName: customer?.full_name,
  });

  const cartItemsHtml = cart.items.length > 0
    ? cart.items.map(item => CartItem({ item })).join('')
    : '<p class="text-center text-gray-500 py-8">Your cart is empty</p>';

  return `
    ${headerHtml}
    <main class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p class="text-gray-600 mt-1">${cart.item_count} item${cart.item_count !== 1 ? 's' : ''} in your cart</p>
        </div>
        <a href="#" data-page="products" class="text-[#0077b6] hover:text-[#03045e]">
          ← Continue Shopping
        </a>
      </div>
      
      <div class="space-y-4">
        ${cartItemsHtml}
      </div>
      
      ${cart.items.length > 0 ? `
        <div class="mt-8 bg-white rounded-xl shadow-md p-6">
          <div class="flex items-center justify-between mb-4">
            <span class="text-lg text-gray-600">Subtotal</span>
            <span class="text-2xl font-bold text-gray-900">Rs. ${parseFloat(cart.total).toLocaleString()}</span>
          </div>
          <button id="checkout-btn" class="btn btn-primary w-full py-3 text-lg">
            Proceed to Checkout
          </button>
        </div>
      ` : ''}
      </div>
    </main>
  `;
}

// Track if an action is in progress
let isProcessing = false;
let currentHandler = null;

export function initCartPage(container, navigate) {
  const state = store.getState();
  
  // Remove previous handler if exists
  if (currentHandler) {
    container.removeEventListener('click', currentHandler);
  }
  
  currentHandler = async (e) => {
    // Quantity buttons
    const quantityBtn = e.target.closest('.quantity-btn');
    if (quantityBtn) {
      if (isProcessing || quantityBtn.disabled) return;
      
      const action = quantityBtn.dataset.action;
      const cartId = quantityBtn.dataset.cartId;
      const currentQuantity = parseInt(quantityBtn.dataset.quantity);
      const stock = parseInt(quantityBtn.dataset.stock);
      
      let newQuantity = action === 'increase' ? currentQuantity + 1 : currentQuantity - 1;
      
      // Don't allow quantity below 1
      if (newQuantity < 1) {
        return;
      }
      
      // Don't allow quantity above stock
      if (newQuantity > stock) {
        Toast(`Only ${stock} units available in stock`, 'error');
        return;
      }
      
      isProcessing = true;
      quantityBtn.disabled = true;
      
      try {
        await cartAPI.updateItem(cartId, newQuantity);
        const cart = await cartAPI.getItems(state.customer.id);
        store.setCart(cart);
      } catch (error) {
        Toast('Failed to update quantity', 'error');
      } finally {
        isProcessing = false;
      }
    }
    
    // Remove button
    const removeBtn = e.target.closest('.remove-btn');
    if (removeBtn) {
      if (isProcessing || removeBtn.disabled) return;
      
      const cartId = removeBtn.dataset.cartId;
      isProcessing = true;
      removeBtn.disabled = true;
      removeBtn.textContent = 'Removing...';
      
      try {
        await cartAPI.removeItem(cartId);
        const cart = await cartAPI.getItems(state.customer.id);
        store.setCart(cart);
        Toast('Item removed from cart', 'success');
      } catch (error) {
        Toast('Failed to remove item', 'error');
        removeBtn.disabled = false;
        removeBtn.textContent = 'Remove';
      } finally {
        isProcessing = false;
      }
    }
    
    // Continue shopping
    if (e.target.closest('[data-page="products"]')) {
      e.preventDefault();
      navigate('products');
    }
    
    // Checkout button
    if (e.target.closest('#checkout-btn')) {
      navigate('checkout');
    }
    
    // Cart button
    if (e.target.closest('#cart-btn')) {
      // Already on cart page
    }
    
    // Logout button
    if (e.target.closest('#logout-btn')) {
      store.logout();
      navigate('customer');
    }
  };
  
  container.addEventListener('click', currentHandler);
}

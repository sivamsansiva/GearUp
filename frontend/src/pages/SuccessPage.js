import { orderAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Header } from '../components/Header.js';

export function SuccessPage({ orderId, customer, cart }) {
  const headerHtml = Header({
    cartCount: cart.item_count,
    customerName: customer?.full_name,
  });

  return `
    ${headerHtml}
    <main class="min-h-screen bg-gradient-to-br from-[#caf0f8] via-[#90e0ef] to-[#00b4d8] flex items-center justify-center px-4 py-16">
      <div class="text-center bg-white rounded-2xl shadow-2xl p-8 max-w-md">
        <div class="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg class="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
        <p class="text-gray-600 mb-2">Thank you for shopping with GearUp</p>
        <p class="text-gray-600 mb-8">Order #${orderId}</p>
        
        <div class="bg-[#caf0f8] border border-[#00b4d8] rounded-lg p-4 mb-8">
          <p class="text-[#03045e]">
            A confirmation email has been sent to <strong>${customer?.email}</strong>
          </p>
        </div>
        
        <a href="#" data-page="products" class="btn btn-primary inline-block px-8 py-3">
          Continue Shopping
        </a>
      </div>
    </main>
  `;
}

export function initSuccessPage(container, navigate) {
  container.addEventListener('click', (e) => {
    if (e.target.closest('[data-page="products"]')) {
      e.preventDefault();
      navigate('products');
    }
    
    if (e.target.closest('#cart-btn')) {
      navigate('cart');
    }
    
    if (e.target.closest('#logout-btn')) {
      store.logout();
      navigate('customer');
    }
  });
}

import { cartAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Header } from '../components/Header.js';
import { Toast } from '../components/Toast.js';

export function ProductDetailPage({ product, cart, customer }) {
  const headerHtml = Header({
    cartCount: cart.item_count,
    customerName: customer?.full_name,
  });

  if (!product) {
    return `
      ${headerHtml}
      <main class="max-w-7xl mx-auto px-4 py-8">
        <p class="text-center text-gray-500">Product not found</p>
      </main>
    `;
  }

  const inStock = product.stock > 0;
  const stockStatus = inStock 
    ? `<span class="text-green-600 font-medium">${product.stock} in stock</span>`
    : `<span class="text-red-600 font-medium">Out of stock</span>`;

  return `
    ${headerHtml}
    <main class="min-h-screen bg-gray-50">
      <div class="max-w-6xl mx-auto px-4 py-8">
      <a href="#" data-page="products" class="inline-flex items-center text-[#0077b6] hover:text-[#03045e] mb-6">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        Back to Products
      </a>
      
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div class="grid md:grid-cols-2 gap-0">
          <!-- Product Image -->
          <div class="bg-gray-100 p-8 flex items-center justify-center">
            <img 
              src="${product.image || 'https://via.placeholder.com/500x500?text=No+Image'}" 
              alt="${product.name}"
              class="max-w-full max-h-96 object-contain rounded-lg"
              onerror="this.src='https://via.placeholder.com/500x500?text=No+Image'"
            />
          </div>
          
          <!-- Product Details -->
          <div class="p-8">
            <span class="inline-block px-3 py-1 text-sm font-medium text-[#0077b6] bg-[#caf0f8] rounded-full mb-4">
              ${product.category || 'Tech'}
            </span>
            
            <h1 class="text-3xl font-bold text-gray-900 mb-4">${product.name}</h1>
            
            <div class="flex items-center gap-4 mb-6">
              <span class="text-4xl font-bold text-gray-900">Rs. ${parseFloat(product.price).toLocaleString()}</span>
            </div>
            
            <div class="mb-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p class="text-gray-600 leading-relaxed">${product.description}</p>
            </div>
            
            <div class="mb-8">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Availability</h3>
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full ${inStock ? 'bg-green-500' : 'bg-red-500'}"></div>
                <span class="text-gray-600">${inStock ? `${product.stock} units available` : 'Currently unavailable'}</span>
              </div>
            </div>
            
            <div class="flex items-center gap-4">
              <button 
                id="add-to-cart-detail-btn"
                class="btn btn-primary flex-1 py-4 text-lg ${!inStock ? 'opacity-50 cursor-not-allowed' : ''}"
                data-product-id="${product.id}"
                ${!inStock ? 'disabled' : ''}
              >
                ${inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
            
            <div class="mt-6 pt-6 border-t border-gray-200">
              <div class="flex items-center gap-2 text-gray-500 text-sm">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                </svg>
                <span>Free shipping on orders over Rs. 15,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  `;
}

let isAddingToCart = false;
let currentHandler = null;

export function initProductDetailPage(container, navigate) {
  // Remove previous handler if exists
  if (currentHandler) {
    container.removeEventListener('click', currentHandler);
  }
  
  currentHandler = async (e) => {
    // Back to products
    if (e.target.closest('[data-page="products"]')) {
      e.preventDefault();
      navigate('products');
      return;
    }
    
    // Add to cart button
    const addBtn = e.target.closest('#add-to-cart-detail-btn');
    if (addBtn && !addBtn.disabled) {
      if (isAddingToCart) return;
      
      const productId = addBtn.dataset.productId;
      const customer = store.getState().customer;
      
      if (!customer) {
        Toast('Please register first', 'error');
        return;
      }
      
      isAddingToCart = true;
      addBtn.disabled = true;
      addBtn.textContent = 'Adding...';
      
      try {
        await cartAPI.addItem(customer.id, productId, 1);
        const cart = await cartAPI.getItems(customer.id);
        store.setCart(cart);
        Toast('Added to cart!', 'success');
        addBtn.textContent = 'Added ✓';
        setTimeout(() => {
          addBtn.textContent = 'Add to Cart';
          addBtn.disabled = false;
        }, 1500);
      } catch (error) {
        Toast('Failed to add to cart', 'error');
        addBtn.textContent = 'Add to Cart';
        addBtn.disabled = false;
      } finally {
        isAddingToCart = false;
      }
    }
    
    // Cart button
    if (e.target.closest('#cart-btn')) {
      navigate('cart');
    }
    
    // Logout button
    if (e.target.closest('#logout-btn')) {
      store.logout();
      navigate('customer');
    }
  };
  
  container.addEventListener('click', currentHandler);
}

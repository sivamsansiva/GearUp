import { cartAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Header } from '../components/Header.js';
import { ProductCard } from '../components/ProductCard.js';
import { Loading } from '../components/Loading.js';
import { Toast } from '../components/Toast.js';

// Track if add to cart is in progress to prevent double clicks
let isAddingToCart = false;

// Current filter state
let currentFilters = {
  category: 'all',
  priceRange: 'all',
  sortBy: 'default'
};

// Pagination state
let currentPage = 1;
const ITEMS_PER_PAGE = 8;

function getCategories(products) {
  const categories = [...new Set(products.map(p => p.category))].filter(Boolean);
  return categories.sort();
}

function filterProducts(products) {
  let filtered = [...products];
  
  // Filter by category
  if (currentFilters.category !== 'all') {
    filtered = filtered.filter(p => p.category === currentFilters.category);
  }
  
  // Filter by price range
  if (currentFilters.priceRange !== 'all') {
    const [min, max] = currentFilters.priceRange.split('-').map(Number);
    filtered = filtered.filter(p => {
      const price = parseFloat(p.price);
      if (max) {
        return price >= min && price <= max;
      }
      return price >= min;
    });
  }
  
  // Sort products
  switch (currentFilters.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      break;
    case 'price-high':
      filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }
  
  return filtered;
}

export function ProductsPage({ products, cart, customer }) {
  const headerHtml = Header({
    cartCount: cart.item_count,
    customerName: customer?.full_name,
  });

  if (!products || products.length === 0) {
    return `
      ${headerHtml}
      <main class="max-w-7xl mx-auto px-4 py-8">
        ${Loading()}
      </main>
    `;
  }

  const categories = getCategories(products);
  const filteredProducts = filterProducts(products);
  
  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  const productsHtml = paginatedProducts.map(product => ProductCard({ product })).join('');

  const categoryOptions = categories.map(cat => 
    `<option value="${cat}" ${currentFilters.category === cat ? 'selected' : ''}>${cat}</option>`
  ).join('');

  return `
    ${headerHtml}
    <main class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="mb-8">
        <div class="text-center mb-4">
          <h1 class="text-3xl font-bold text-gray-900">Our Products</h1>
          <p class="text-gray-600 mt-2">Discover the latest tech gear</p>
        </div>
        <div class="flex justify-end">
          <button id="toggle-filters" class="btn btn-secondary flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
            </svg>
            <span>Filters</span>
          </button>
        </div>
      </div>
      
      <!-- Filters -->
      <div id="filters-section" class="bg-white rounded-xl shadow-lg p-4 mb-6 hidden">
        <div class="flex flex-wrap gap-4 items-center">
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700">Category:</label>
            <select id="filter-category" class="input py-2 px-3 min-w-[150px]">
              <option value="all" ${currentFilters.category === 'all' ? 'selected' : ''}>All Categories</option>
              ${categoryOptions}
            </select>
          </div>
          
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700">Price:</label>
            <select id="filter-price" class="input py-2 px-3 min-w-[180px]">
              <option value="all" ${currentFilters.priceRange === 'all' ? 'selected' : ''}>All Prices</option>
              <option value="0-50000" ${currentFilters.priceRange === '0-50000' ? 'selected' : ''}>Under Rs. 50,000</option>
              <option value="50000-100000" ${currentFilters.priceRange === '50000-100000' ? 'selected' : ''}>Rs. 50,000 - 1,00,000</option>
              <option value="100000-300000" ${currentFilters.priceRange === '100000-300000' ? 'selected' : ''}>Rs. 1,00,000 - 3,00,000</option>
              <option value="300000-" ${currentFilters.priceRange === '300000-' ? 'selected' : ''}>Above Rs. 3,00,000</option>
            </select>
          </div>
          
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700">Sort:</label>
            <select id="filter-sort" class="input py-2 px-3 min-w-[150px]">
              <option value="default" ${currentFilters.sortBy === 'default' ? 'selected' : ''}>Default</option>
              <option value="price-low" ${currentFilters.sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-high" ${currentFilters.sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
              <option value="name" ${currentFilters.sortBy === 'name' ? 'selected' : ''}>Name: A to Z</option>
            </select>
          </div>
          
          <button id="clear-filters" class="text-[#0077b6] hover:text-[#03045e] text-sm font-medium ml-auto">
            Clear Filters
          </button>
        </div>
        
        <div class="mt-3 text-sm text-gray-500">
          Showing ${startIndex + 1}-${Math.min(endIndex, filteredProducts.length)} of ${filteredProducts.length} products
        </div>
      </div>
      
      ${filteredProducts.length > 0 ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          ${productsHtml}
        </div>
        
        <!-- Pagination Controls -->
        ${totalPages > 1 ? `
          <div class="mt-8 flex justify-center items-center gap-6">
            <button 
              id="prev-page" 
              class="flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-600 hover:text-white shadow-md hover:shadow-lg'}"
              ${currentPage === 1 ? 'disabled' : ''}
              style="${currentPage === 1 ? '' : 'color: #0077b6; border-color: #0077b6;'}"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              <span>Previous</span>
            </button>
            
            <div class="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-md border border-gray-200">
              <span class="text-sm font-semibold text-gray-700">
                Page <span class="text-lg" style="color: #0077b6;">${currentPage}</span> of <span class="text-gray-900">${totalPages}</span>
              </span>
            </div>
            
            <button 
              id="next-page" 
              class="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : ''}"
              ${currentPage === totalPages ? 'disabled' : ''}
              style="${currentPage === totalPages ? '' : 'background-color: #0077b6; color: white; border: 2px solid #0077b6;'}"
              onmouseover="${currentPage === totalPages ? '' : 'this.style.backgroundColor=\'#03045e\'; this.style.borderColor=\'#03045e\';'}"
              onmouseout="${currentPage === totalPages ? '' : 'this.style.backgroundColor=\'#0077b6\'; this.style.borderColor=\'#0077b6\';'}"
            >
              <span>Next</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        ` : ''}
      ` : `
        <div class="text-center py-12">
          <p class="text-gray-500 text-lg">No products match your filters</p>
          <button id="clear-filters-empty" class="mt-4 text-[#0077b6] hover:text-[#03045e] font-medium">
            Clear all filters
          </button>
        </div>
      `}
      </div>
    </main>
  `;
}

// Store the handler reference so we can remove it
let currentHandler = null;
let currentChangeHandler = null;

function rerenderProducts() {
  const state = store.getState();
  // Trigger re-render by notifying store (this will call renderPage in main.js)
  store.setProducts([...state.products]);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function initProductsPage(container, navigate) {
  // Remove previous handlers if exists
  if (currentHandler) {
    container.removeEventListener('click', currentHandler);
  }
  if (currentChangeHandler) {
    container.removeEventListener('change', currentChangeHandler);
  }
  
  // Toggle filters visibility
  const toggleFiltersBtn = container.querySelector('#toggle-filters');
  const filtersSection = container.querySelector('#filters-section');
  
  if (toggleFiltersBtn && filtersSection) {
    toggleFiltersBtn.addEventListener('click', () => {
      filtersSection.classList.toggle('hidden');
    });
  }
  
  // Handle filter changes
  currentChangeHandler = (e) => {
    if (e.target.id === 'filter-category') {
      currentFilters.category = e.target.value;
      currentPage = 1; // Reset to first page
      rerenderProducts();
    }
    if (e.target.id === 'filter-price') {
      currentFilters.priceRange = e.target.value;
      currentPage = 1; // Reset to first page
      rerenderProducts();
    }
    if (e.target.id === 'filter-sort') {
      currentFilters.sortBy = e.target.value;
      currentPage = 1; // Reset to first page
      rerenderProducts();
    }
  };
  container.addEventListener('change', currentChangeHandler);
  
  // Create new click handler
  currentHandler = async (e) => {
    // Clear filters buttons
    if (e.target.closest('#clear-filters') || e.target.closest('#clear-filters-empty')) {
      currentFilters = { category: 'all', priceRange: 'all', sortBy: 'default' };
      currentPage = 1; // Reset to first page
      rerenderProducts();
      return;
    }
    
    // Pagination buttons
    if (e.target.closest('#prev-page')) {
      if (currentPage > 1) {
        currentPage--;
        rerenderProducts();
        scrollToTop();
      }
      return;
    }
    
    if (e.target.closest('#next-page')) {
      const state = store.getState();
      const filteredProducts = filterProducts(state.products);
      const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
      if (currentPage < totalPages) {
        currentPage++;
        rerenderProducts();
        scrollToTop();
      }
      return;
    }
    
    // Handle Add to Cart button click (higher priority)
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) {
      // Prevent double clicks
      if (isAddingToCart || addBtn.disabled) {
        return;
      }
      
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
      } catch (error) {
        Toast('Failed to add to cart', 'error');
      } finally {
        isAddingToCart = false;
        addBtn.disabled = false;
        addBtn.textContent = 'Add to Cart';
      }
      return; // Stop processing after add-to-cart
    }
    
    // Handle product card click (navigate to detail page)
    const productCard = e.target.closest('.product-card');
    if (productCard) {
      const productId = productCard.dataset.productViewId;
      if (productId) {
        navigate('product-detail', { productId });
        return;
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
  
  // Add the handler
  container.addEventListener('click', currentHandler);
}

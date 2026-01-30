export function ProductCard({ product, onAddToCart }) {
  return `
    <div class="card hover:shadow-2xl transition-all duration-300 cursor-pointer product-card shadow-lg" data-product-view-id="${product.id}">
      <div class="h-48 overflow-hidden bg-gray-100">
        <img 
          src="${product.image || 'https://via.placeholder.com/400x300?text=No+Image'}" 
          alt="${product.name}"
          class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'"
        />
      </div>
      <div class="p-4">
        <span class="text-xs font-medium text-[#0077b6] uppercase tracking-wider">${product.category || 'Tech'}</span>
        <h3 class="text-lg font-semibold text-gray-900 mt-1 line-clamp-1">${product.name}</h3>
        <p class="text-gray-600 text-sm mt-2 line-clamp-2">${product.description}</p>
        <div class="flex items-center justify-between mt-4">
          <span class="text-2xl font-bold text-gray-900">Rs. ${parseFloat(product.price).toLocaleString()}</span>
          <button 
            class="btn btn-primary add-to-cart-btn"
            data-product-id="${product.id}"
          >
            Add to Cart
          </button>
        </div>
        <p class="text-sm text-gray-500 mt-2">${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
      </div>
    </div>
  `;
}

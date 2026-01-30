export function CartItem({ item, onUpdateQuantity, onRemove }) {
  const product = item.product_details;
  const isMinQuantity = item.quantity <= 1;
  const isMaxQuantity = item.quantity >= product.stock;
  
  return `
    <div class="flex items-center gap-4 p-4 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow" data-cart-item-id="${item.id}">
      <div class="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img 
          src="${product.image || 'https://via.placeholder.com/100x100?text=No+Image'}" 
          alt="${product.name}"
          class="w-full h-full object-cover"
          onerror="this.src='https://via.placeholder.com/100x100?text=No+Image'"
        />
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="font-medium text-gray-900 truncate">${product.name}</h4>
        <p class="text-gray-600">Rs. ${parseFloat(product.price).toLocaleString()}</p>
        ${isMaxQuantity ? '<p class="text-xs text-orange-600 mt-1">Max quantity reached</p>' : ''}
      </div>
      <div class="flex items-center gap-2">
        <button 
          class="quantity-btn w-8 h-8 rounded-full flex items-center justify-center ${isMinQuantity ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}"
          data-action="decrease"
          data-cart-id="${item.id}"
          data-quantity="${item.quantity}"
          data-stock="${product.stock}"
          ${isMinQuantity ? 'disabled' : ''}
        >
          -
        </button>
        <span class="w-8 text-center font-medium">${item.quantity}</span>
        <button 
          class="quantity-btn w-8 h-8 rounded-full flex items-center justify-center ${isMaxQuantity ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}"
          data-action="increase"
          data-cart-id="${item.id}"
          data-quantity="${item.quantity}"
          data-stock="${product.stock}"
          ${isMaxQuantity ? 'disabled' : ''}
        >
          +
        </button>
      </div>
      <div class="flex items-center gap-3">
        <p class="font-semibold text-gray-900">Rs. ${parseFloat(item.subtotal).toLocaleString()}</p>
        <button 
          class="remove-btn w-9 h-9 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all shadow-sm hover:shadow-md"
          data-cart-id="${item.id}"
          title="Remove from cart"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>
      </div>
    </div>
  `;
}

import { orderAPI, productAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Header } from '../components/Header.js';
import { Toast } from '../components/Toast.js';

export function CheckoutPage({ cart, customer }) {
  const headerHtml = Header({
    cartCount: cart.item_count,
    customerName: customer?.full_name,
  });

  if (cart.items.length === 0) {
    return `
      ${headerHtml}
      <main class="max-w-4xl mx-auto px-4 py-8">
        <div class="text-center py-16">
          <h1 class="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <a href="#" data-page="products" class="text-[#0077b6] hover:text-[#03045e]">
            Browse Products
          </a>
        </div>
      </main>
    `;
  }

  const orderSummaryHtml = cart.items.map(item => `
    <div class="flex justify-between py-2">
      <span class="text-gray-600">${item.product_details.name} x ${item.quantity}</span>
      <span class="font-medium">Rs. ${parseFloat(item.subtotal).toLocaleString()}</span>
    </div>
  `).join('');

  return `
    ${headerHtml}
    <main class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Checkout</h1>
        <a href="#" data-page="cart" class="text-[#0077b6] hover:text-[#03045e]">
          ← Back to Cart
        </a>
      </div>
      
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <h2 class="text-xl font-semibold mb-4">Delivery Details</h2>
          <form id="checkout-form" class="space-y-4">
            <div>
              <label for="country" class="block text-sm font-medium text-gray-700 mb-1">Country *</label>
              <select 
                id="country" 
                name="country" 
                required 
                class="input"
              >
                <option value="Sri Lanka" selected>Sri Lanka</option>
              </select>
            </div>
            
            <div>
              <label for="address_line1" class="block text-sm font-medium text-gray-700 mb-1">Address line 1 *</label>
              <input 
                type="text" 
                id="address_line1" 
                name="address_line1" 
                required 
                class="input"
                placeholder="Street address, P.O. box"
              />
            </div>
            
            <div>
              <label for="address_line2" class="block text-sm font-medium text-gray-700 mb-1">Address line 2</label>
              <input 
                type="text" 
                id="address_line2" 
                name="address_line2" 
                class="input"
                placeholder="Apartment, suite, unit, building, floor, etc."
              />
            </div>
            
            <div>
              <label for="city" class="block text-sm font-medium text-gray-700 mb-1">City *</label>
              <input 
                type="text" 
                id="city" 
                name="city" 
                required 
                class="input"
                placeholder="Enter city"
              />
            </div>
            
            <div>
              <label for="postal_code" class="block text-sm font-medium text-gray-700 mb-1">Postal code *</label>
              <input 
                type="text" 
                id="postal_code" 
                name="postal_code" 
                required 
                class="input"
                placeholder="Enter postal code"
              />
            </div>
            
            <div>
              <label for="contact_phone" class="block text-sm font-medium text-gray-700 mb-1">Contact Phone *</label>
              <input 
                type="tel" 
                id="contact_phone" 
                name="contact_phone" 
                required 
                class="input"
                value="${customer?.phone_number || ''}"
                placeholder="0123456789"
              />
            </div>
            
            <div>
              <label for="notes" class="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
              <textarea 
                id="notes" 
                name="notes" 
                rows="2"
                class="input resize-none"
                placeholder="Any special instructions..."
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              class="btn btn-primary w-full py-3 text-lg mt-6"
            >
              Place Order - Rs. ${parseFloat(cart.total).toLocaleString()}
            </button>
          </form>
        </div>
        
        <div>
          <h2 class="text-xl font-semibold mb-4">Order Summary</h2>
          <div class="bg-white rounded-xl shadow-md p-6">
            <div class="divide-y divide-gray-200">
              ${orderSummaryHtml}
            </div>
            <div class="border-t border-gray-200 mt-4 pt-4">
              <div class="flex justify-between">
                <span class="text-lg font-semibold">Total</span>
                <span class="text-2xl font-bold text-[#0077b6]">Rs. ${parseFloat(cart.total).toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          <div class="mt-6 bg-gray-50 rounded-lg p-4">
            <h3 class="font-medium text-gray-900 mb-2">Customer Details</h3>
            <p class="text-gray-600 text-sm">${customer?.full_name}</p>
            <p class="text-gray-600 text-sm">${customer?.email}</p>
          </div>
        </div>
      </div>
    </main>
  `;
}

export function initCheckoutPage(container, navigate) {
  const form = container.querySelector('#checkout-form');
  const state = store.getState();
  
  if (!form) return;
  
  // Get form fields
  const addressLine1Field = form.querySelector('#address_line1');
  const addressLine2Field = form.querySelector('#address_line2');
  const cityField = form.querySelector('#city');
  const postalCodeField = form.querySelector('#postal_code');
  const contactPhoneField = form.querySelector('#contact_phone');
  
  // Real-time phone validation
  contactPhoneField.addEventListener('input', (e) => {
    // Allow only numbers
    e.target.value = e.target.value.replace(/\D/g, '');
    
    // Validate as user types
    const value = e.target.value;
    const errorMsg = contactPhoneField.nextElementSibling;
    
    if (value.length > 0 && value.length !== 10) {
      if (!errorMsg || !errorMsg.classList.contains('error-message')) {
        const error = document.createElement('p');
        error.className = 'error-message text-red-500 text-sm mt-1';
        error.textContent = 'Phone number must be exactly 10 digits';
        contactPhoneField.parentElement.appendChild(error);
      }
      contactPhoneField.classList.add('border-red-500');
      contactPhoneField.classList.remove('border-gray-300');
    } else {
      if (errorMsg && errorMsg.classList.contains('error-message')) {
        errorMsg.remove();
      }
      contactPhoneField.classList.remove('border-red-500');
      contactPhoneField.classList.add('border-gray-300');
    }
  });
  
  // Validation function
  function validateForm() {
    let isValid = true;
    const errors = [];
    
    // Clear previous error messages
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    form.querySelectorAll('.border-red-500').forEach(el => {
      el.classList.remove('border-red-500');
      el.classList.add('border-gray-300');
    });
    
    // Validate address line 1
    const addressLine1 = addressLine1Field.value.trim();
    if (!addressLine1) {
      isValid = false;
      errors.push({ field: addressLine1Field, message: 'Address line 1 is required' });
    } else if (addressLine1.length < 5) {
      isValid = false;
      errors.push({ field: addressLine1Field, message: 'Please enter a valid address (at least 5 characters)' });
    }
    
    // Validate city
    const city = cityField.value.trim();
    if (!city) {
      isValid = false;
      errors.push({ field: cityField, message: 'City is required' });
    } else if (city.length < 3) {
      isValid = false;
      errors.push({ field: cityField, message: 'Please enter a valid city name (at least 3 characters)' });
    }
    
    // Validate postal code
    const postalCode = postalCodeField.value.trim();
    if (!postalCode) {
      isValid = false;
      errors.push({ field: postalCodeField, message: 'Postal code is required' });
    } else if (postalCode.length < 4) {
      isValid = false;
      errors.push({ field: postalCodeField, message: 'Please enter a valid postal code' });
    }
    
    // Validate phone number
    const phone = contactPhoneField.value.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    
    if (!phone) {
      isValid = false;
      errors.push({ field: contactPhoneField, message: 'Contact phone is required' });
    } else if (phoneDigits.length !== 10) {
      isValid = false;
      errors.push({ field: contactPhoneField, message: 'Phone number must be exactly 10 digits' });
    } else if (!/^\d+$/.test(phoneDigits)) {
      isValid = false;
      errors.push({ field: contactPhoneField, message: 'Phone number must contain only numbers' });
    }
    
    // Display errors
    errors.forEach(({ field, message }) => {
      field.classList.add('border-red-500');
      field.classList.remove('border-gray-300');
      
      const errorDiv = document.createElement('p');
      errorDiv.className = 'error-message text-red-500 text-sm mt-1';
      errorDiv.textContent = message;
      field.parentElement.appendChild(errorDiv);
    });
    
    return isValid;
  }
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      Toast('Please fix the errors in the form', 'error');
      return;
    }
    
    const formData = new FormData(form);
    const addressLine1 = formData.get('address_line1').trim();
    const addressLine2 = formData.get('address_line2')?.trim() || '';
    const city = formData.get('city').trim();
    const postalCode = formData.get('postal_code').trim();
    const country = formData.get('country').trim();
    
    // Construct full address
    const addressParts = [addressLine1];
    if (addressLine2) addressParts.push(addressLine2);
    addressParts.push(city);
    addressParts.push(postalCode);
    addressParts.push(country);
    
    const deliveryAddress = addressParts.join(', ');
    
    const orderData = {
      customer_id: state.customer.id,
      delivery_address: deliveryAddress,
      contact_phone: formData.get('contact_phone').trim(),
      notes: formData.get('notes')?.trim() || '',
    };
    
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    
    try {
      const order = await orderAPI.create(orderData);
      store.setCart({ items: [], total: 0, item_count: 0 });
      
      // Refresh products to get updated stock
      const updatedProducts = await productAPI.getAll();
      store.setProducts(updatedProducts);
      
      Toast('Order placed successfully! Check your email for confirmation.', 'success');
      navigate('success', { orderId: order.id });
    } catch (error) {
      Toast(error.message, 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = `Place Order - Rs. ${parseFloat(state.cart.total).toLocaleString()}`;
    }
  });
  
  // Navigation handlers
  container.addEventListener('click', (e) => {
    if (e.target.closest('[data-page="cart"]')) {
      e.preventDefault();
      navigate('cart');
    }
    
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

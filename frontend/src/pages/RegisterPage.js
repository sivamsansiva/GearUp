import { customerAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Toast } from '../components/Toast.js';

export function RegisterPage({ onSuccess }) {
  return `
    <div class="min-h-screen bg-gradient-to-br from-[#caf0f8] to-[#00b4d8] flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <svg class="w-16 h-16 text-[#0077b6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-gray-900">Create Account</h1>
          <p class="text-gray-600 mt-2">Join GearUp today</p>
        </div>
        
        <form id="register-form" class="space-y-4">
          <div>
            <label for="full_name" class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input 
              type="text" 
              id="full_name" 
              name="full_name" 
              required
              class="input"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label for="register_email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input 
              type="email" 
              id="register_email" 
              name="email" 
              required
              class="input"
              placeholder="john@example.com"
            />
          </div>
          
          <div>
            <label for="register_password" class="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <input 
              type="password" 
              id="register_password" 
              name="password" 
              required
              class="input"
              placeholder="Create a password (min. 6 characters)"
              minlength="6"
            />
          </div>
          
          <div>
            <label for="confirm_password" class="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
            <input 
              type="password" 
              id="confirm_password" 
              name="confirm_password" 
              required
              class="input"
              placeholder="Re-enter your password"
              minlength="6"
            />
          </div>
          
          <div>
            <label for="phone_number" class="block text-sm font-medium text-gray-700 mb-1">Phone Number * (10 digits)</label>
            <input 
              type="tel" 
              id="phone_number" 
              name="phone_number" 
              required
              class="input"
              placeholder="0771234567"
              pattern="[0-9]{10}"
              inputmode="numeric"
              maxlength="10"
            />
          </div>
          
          <div>
            <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Address *</label>
            <textarea 
              id="address" 
              name="address" 
              required
              rows="3"
              class="input resize-none"
              placeholder="123 Main St, City, Country"
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            class="btn btn-primary w-full py-3 text-lg"
          >
            Create Account
          </button>
        </form>
        
        <div class="text-center mt-6">
          <p class="text-sm text-gray-600">
            Already have an account? 
            <a href="#" id="go-to-login" class="text-[#0077b6] hover:text-[#03045e] font-medium underline">Sign in here</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

export function initRegisterPage(container, onSuccess, navigate) {
  const registerForm = container.querySelector('#register-form');
  const loginLink = container.querySelector('#go-to-login');
  const phoneInput = container.querySelector('#phone_number');
  
  // Navigate to login page
  loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('login');
  });
  
  // Allow only numeric input in phone number field
  phoneInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
  });
  
  // Handle Registration
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(registerForm);
    const customerData = {
      full_name: formData.get('full_name').trim(),
      email: formData.get('email').trim(),
      password: formData.get('password'),
      phone_number: formData.get('phone_number').trim(),
      address: formData.get('address').trim(),
    };
    const confirmPassword = formData.get('confirm_password');
    
    // Basic validation
    if (!customerData.full_name || !customerData.email || !customerData.password || !confirmPassword || !customerData.phone_number || !customerData.address) {
      Toast('Please fill in all fields', 'error');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerData.email)) {
      Toast('Please enter a valid email address', 'error');
      return;
    }
    
    // Password validation
    if (customerData.password.length < 6) {
      Toast('Password must be at least 6 characters', 'error');
      return;
    }
    
    // Confirm password validation
    if (customerData.password !== confirmPassword) {
      Toast('Passwords do not match', 'error');
      return;
    }
    
    // Phone number validation - must be numeric only
    const phoneDigits = customerData.phone_number.replace(/\D/g, '');
    if (phoneDigits !== customerData.phone_number) {
      Toast('Phone number must contain only numbers', 'error');
      return;
    }
    
    if (phoneDigits.length !== 10) {
      Toast('Phone number must be exactly 10 digits', 'error');
      return;
    }
    
    const submitBtn = registerForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';
    
    try {
      // Check if customer already exists
      const existingCustomer = await customerAPI.getByEmail(customerData.email);
      
      if (existingCustomer) {
        Toast('An account with this email already exists. Please sign in.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
        return;
      }
      
      // Create new customer
      const newCustomer = await customerAPI.create(customerData);
      store.setCustomer(newCustomer);
      Toast('Account created successfully!', 'success');
      onSuccess();
    } catch (error) {
      Toast(error.message || 'Registration failed. Please try again.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Account';
    }
  });
}

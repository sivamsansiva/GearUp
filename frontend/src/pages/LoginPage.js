import { customerAPI } from '../services/api.js';
import { store } from '../services/store.js';
import { Toast } from '../components/Toast.js';

export function LoginPage({ onSuccess }) {
  return `
    <div class="min-h-screen bg-gradient-to-br from-[#caf0f8] to-[#00b4d8] flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <svg class="w-16 h-16 text-[#0077b6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p class="text-gray-600 mt-2">Sign in to your account</p>
        </div>
        
        <form id="login-form" class="space-y-4">
          <div>
            <label for="login_email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input 
              type="email" 
              id="login_email" 
              name="email" 
              required 
              class="input"
              placeholder="john@example.com"
            />
          </div>
          
          <div>
            <label for="login_password" class="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <div class="relative">
              <input 
                type="password" 
                id="login_password" 
                name="password" 
                required 
                class="input pr-10"
                placeholder="Enter your password"
              />
              <button 
                type="button" 
                id="toggle-password"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <svg id="eye-open" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                <svg id="eye-closed" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                </svg>
              </button>
            </div>
          </div>
          
          <button 
            type="submit" 
            class="btn btn-primary w-full py-3 text-lg"
          >
            Sign In
          </button>
        </form>
        
        <div class="text-center mt-6">
          <p class="text-sm text-gray-600">
            Don't have an account? 
            <a href="#" id="go-to-register" class="text-[#0077b6] hover:text-[#03045e] font-medium underline">Register here</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

export function initLoginPage(container, onSuccess, navigate) {
  const loginForm = container.querySelector('#login-form');
  const registerLink = container.querySelector('#go-to-register');
  const passwordInput = container.querySelector('#login_password');
  const togglePasswordBtn = container.querySelector('#toggle-password');
  const eyeOpen = container.querySelector('#eye-open');
  const eyeClosed = container.querySelector('#eye-closed');
  
  // Navigate to register page
  registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('register');
  });
  
  // Toggle password visibility
  togglePasswordBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    eyeOpen.classList.toggle('hidden');
    eyeClosed.classList.toggle('hidden');
  });
  
  // Handle Login
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const email = formData.get('email').trim();
    const password = formData.get('password');
    
    if (!email || !password) {
      Toast('Please fill in all fields', 'error');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Toast('Please enter a valid email address', 'error');
      return;
    }
    
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    
    try {
      // Authenticate with email and password
      const customer = await customerAPI.login(email, password);
      store.setCustomer(customer);
      Toast('Welcome back, ' + customer.full_name + '!', 'success');
      onSuccess();
    } catch (error) {
      Toast(error.message, 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });
}

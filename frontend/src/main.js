import './style.css';
import { store } from './services/store.js';
import { productAPI, cartAPI } from './services/api.js';
import { LoginPage, initLoginPage } from './pages/LoginPage.js';
import { RegisterPage, initRegisterPage } from './pages/RegisterPage.js';
import { ProductsPage, initProductsPage } from './pages/ProductsPage.js';
import { ProductDetailPage, initProductDetailPage } from './pages/ProductDetailPage.js';
import { CartPage, initCartPage } from './pages/CartPage.js';
import { CheckoutPage, initCheckoutPage } from './pages/CheckoutPage.js';
import { SuccessPage, initSuccessPage } from './pages/SuccessPage.js';

const app = document.getElementById('app');
let currentPage = 'login';
let pageParams = {};
let isInitialized = false;

// Load initial data once
async function loadInitialData() {
  if (isInitialized) return;
  isInitialized = true;
  
  const state = store.getState();
  
  // Load products
  if (state.products.length === 0) {
    try {
      const products = await productAPI.getAll();
      store.setProducts(products);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  }
  
  // Load cart if customer exists
  if (state.customer && !state.cart.loaded) {
    try {
      const cart = await cartAPI.getItems(state.customer.id);
      store.setCart(cart);
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  }
}

// Router
function navigate(page, params = {}) {
  currentPage = page;
  pageParams = params;
  renderPage();
}

// Render function - just renders HTML, no data loading
function renderPage() {
  const state = store.getState();
  
  // Redirect to login page if not logged in (except for login/register pages)
  if (!state.customer && currentPage !== 'login' && currentPage !== 'register') {
    currentPage = 'login';
  }
  
  // Redirect to products if logged in and on login/register page
  if (state.customer && (currentPage === 'login' || currentPage === 'register')) {
    currentPage = 'products';
  }
  
  let html = '';
  
  switch (currentPage) {
    case 'login':
      html = LoginPage({ onSuccess: () => navigate('products') });
      break;
    case 'register':
      html = RegisterPage({ onSuccess: () => navigate('products') });
      break;
    case 'products':
      html = ProductsPage({ 
        products: state.products, 
        cart: state.cart, 
        customer: state.customer 
      });
      break;
    case 'cart':
      html = CartPage({ cart: state.cart, customer: state.customer });
      break;
    case 'checkout':
      html = CheckoutPage({ cart: state.cart, customer: state.customer });
      break;
    case 'success':
      html = SuccessPage({ 
        orderId: pageParams.orderId, 
        customer: state.customer, 
        cart: state.cart 
      });
      break;
    case 'product-detail':
      const product = state.products.find(p => p.id === parseInt(pageParams.productId));
      html = ProductDetailPage({ 
        product, 
        cart: state.cart, 
        customer: state.customer 
      });
      break;
    default:
      html = ProductsPage({ 
        products: state.products, 
        cart: state.cart, 
        customer: state.customer 
      });
  }
  
  app.innerHTML = html;
  
  // Initialize page event handlers
  switch (currentPage) {
    case 'login':
      initLoginPage(app, () => {
        isInitialized = false; // Reset to load cart for new customer
        loadInitialData().then(() => navigate('products'));
      }, navigate);
      break;
    case 'register':
      initRegisterPage(app, () => {
        isInitialized = false; // Reset to load cart for new customer
        loadInitialData().then(() => navigate('products'));
      }, navigate);
      break;
    case 'products':
      initProductsPage(app, navigate);
      break;
    case 'cart':
      initCartPage(app, navigate);
      break;
    case 'checkout':
      initCheckoutPage(app, navigate);
      break;
    case 'success':
      initSuccessPage(app, navigate);
      break;
    case 'product-detail':
      initProductDetailPage(app, navigate);
      break;
  }
}

// Subscribe to state changes
store.subscribe(() => {
  renderPage();
});

// Initial load
loadInitialData().then(() => {
  renderPage();
});

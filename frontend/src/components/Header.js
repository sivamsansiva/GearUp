export function Header({ cartCount, onCartClick, onLogout, customerName }) {
  return `
    <header class="bg-gradient-to-r from-[#03045e] to-[#0077b6] shadow-lg sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <a href="#" class="flex items-center gap-2" data-page="products">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <span class="text-2xl font-bold text-white">GearUp</span>
          </a>
          
          <div class="flex items-center gap-4">
            ${customerName ? `
              <span class="text-white/90 hidden sm:block">Hi, ${customerName.split(' ')[0]}</span>
            ` : ''}
            
            <button id="cart-btn" class="relative p-2 text-white hover:text-[#90e0ef] transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              ${cartCount > 0 ? `
                <span class="absolute -top-1 -right-1 bg-[#00b4d8] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  ${cartCount}
                </span>
              ` : ''}
            </button>
            
            ${customerName ? `
              <button id="logout-btn" class="text-white hover:text-red-400 transition-colors text-sm font-medium">
                Logout
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    </header>
  `;
}

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const updateCounts = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setCartCount(cart.length);
      setWishlistCount(wishlist.length);
    };

    updateCounts();
    window.addEventListener('storage', updateCounts);
    
    // Custom event for cart/wishlist updates
    window.addEventListener('cartUpdated', updateCounts);
    window.addEventListener('wishlistUpdated', updateCounts);

    return () => {
      window.removeEventListener('storage', updateCounts);
      window.removeEventListener('cartUpdated', updateCounts);
      window.removeEventListener('wishlistUpdated', updateCounts);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full font-sans relative">
      {/* Main Navbar */}
      <div className="bg-neutral-900 px-3 sm:px-6 py-2 sm:py-4">
        <div className="max-w-7xl mx-auto">
          {/* Top Row - Logo, Icons, Hamburger */}
          <div className="flex items-center justify-between gap-2">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-yellow-400 flex items-center justify-center text-neutral-900 font-extrabold text-sm sm:text-xl">
                G
              </span>
              <span className="text-white font-extrabold text-base sm:text-2xl tracking-wide">LEGEND</span>
            </Link>

            {/* Search Bar - Tablet and Desktop */}
            <div className="hidden sm:flex flex-1 max-w-xl mx-3">
              <div className="flex w-full rounded-full overflow-hidden bg-white">
                <input
                  type="text"
                  placeholder="Search entire store here ..."
                  className="flex-1 min-w-0 px-4 sm:px-5 py-2 sm:py-3 text-sm text-neutral-700 placeholder-neutral-400 outline-none bg-transparent"
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="bg-yellow-400 hover:bg-yellow-500 px-4 sm:px-6 flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Side - Desktop */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-2 text-white whitespace-nowrap">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v8H3V7zm11 3h3l3 3v2h-6v-5zM5.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                <span className="font-semibold text-xs">Free Shipping $50+</span>
              </div>

              <button
                type="button"
                className="flex items-center gap-1.5 text-white hover:text-yellow-400 transition-colors font-medium text-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                <span>Login</span>
              </button>

              <button type="button" aria-label="Refresh" className="text-white hover:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              {/* Wishlist Button */}
              <button 
                onClick={() => navigate('/wishlist')}
                type="button" 
                aria-label="Wishlist" 
                className="relative text-white hover:text-yellow-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] leading-none w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button 
                onClick={() => navigate('/cart')}
                type="button" 
                aria-label="Cart" 
                className="relative text-white hover:text-yellow-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106" />
                  <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] leading-none w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile & Tablet Icons */}
            <div className="flex lg:hidden items-center gap-1 sm:gap-2 shrink-0">
              {/* Login - hidden on extra small, visible on sm */}
              <button
                type="button"
                aria-label="Login"
                className="hidden sm:flex text-white hover:text-yellow-400 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </button>

              {/* Search Icon - visible on mobile only */}
              <button
                type="button"
                aria-label="Search"
                className="sm:hidden text-white hover:text-yellow-400 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </button>

              <button
                onClick={() => navigate('/wishlist')}
                type="button"
                aria-label="Wishlist"
                className="relative text-white hover:text-yellow-400 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-0 bg-red-600 text-white text-[9px] leading-none w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => navigate('/cart')}
                type="button"
                aria-label="Cart"
                className="relative text-white hover:text-yellow-400 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106" />
                  <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-0 bg-red-600 text-white text-[9px] leading-none w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Hamburger Menu Button */}
              <button
                type="button"
                onClick={toggleMenu}
                className="flex flex-col gap-1.5 p-1 text-white hover:text-yellow-400 transition-colors"
                aria-label="Toggle menu"
              >
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar - visible only on mobile */}
          <div className="sm:hidden mt-2">
            <div className="flex w-full rounded-full overflow-hidden bg-white">
              <input
                type="text"
                placeholder="Search entire store here ..."
                className="flex-1 min-w-0 px-3 py-2 text-sm text-neutral-700 placeholder-neutral-400 outline-none bg-transparent"
              />
              <button
                type="button"
                aria-label="Search"
                className="bg-yellow-400 hover:bg-yellow-500 px-4 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links - Desktop */}
      <div className="hidden lg:block bg-neutral-800">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <ul className="flex items-center gap-8 py-4 text-sm">
            <li className="flex items-center gap-1 text-white font-bold cursor-pointer hover:text-yellow-400 transition-colors">
              HOME
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </li>
            <li className="text-white font-bold cursor-pointer hover:text-yellow-400 transition-colors">
              CATALOG
            </li>
            <li className="flex items-center gap-1 text-yellow-400 font-bold cursor-pointer">
              SHOP
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </li>
            <li className="text-white font-bold cursor-pointer hover:text-yellow-400 transition-colors">
              BLOG
            </li>
            <li className="flex items-center gap-1 text-white font-bold cursor-pointer hover:text-yellow-400 transition-colors">
              PAGES
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[50%] max-w-xs bg-neutral-900 shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-3">
          <button
            type="button"
            onClick={closeMenu}
            className="text-white hover:text-yellow-400 transition-colors p-2"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="px-5 py-2">
          {/* Login Button - Mobile Menu */}
          <div className="mb-5 pb-4 border-b border-neutral-800">
            <button
              type="button"
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-neutral-900 font-bold py-2.5 px-4 rounded-lg transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span>Login / Sign Up</span>
            </button>
          </div>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="block text-white font-bold text-base hover:text-yellow-400 transition-colors py-2 border-b border-neutral-800" onClick={closeMenu}>
                HOME
              </Link>
            </li>
            <li>
              <a href="#" className="block text-white font-bold text-base hover:text-yellow-400 transition-colors py-2 border-b border-neutral-800" onClick={closeMenu}>
                CATALOG
              </a>
            </li>
            <li>
              <a href="#" className="block text-yellow-400 font-bold text-base hover:text-yellow-300 transition-colors py-2 border-b border-neutral-800" onClick={closeMenu}>
                SHOP
              </a>
            </li>
            <li>
              <a href="#" className="block text-white font-bold text-base hover:text-yellow-400 transition-colors py-2 border-b border-neutral-800" onClick={closeMenu}>
                BLOG
              </a>
            </li>
            <li>
              <a href="#" className="block text-white font-bold text-base hover:text-yellow-400 transition-colors py-2 border-b border-neutral-800" onClick={closeMenu}>
                PAGES
              </a>
            </li>
          </ul>

          <div className="mt-5 pt-4 border-t border-neutral-800">
            <div className="flex items-center gap-2 text-white text-xs">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v8H3V7zm11 3h3l3 3v2h-6v-5zM5.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              <span className="font-semibold">Free Shipping On Orders $50+</span>
            </div>
          </div>
        </nav>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />
    </header>
  );
};

export default Navbar;
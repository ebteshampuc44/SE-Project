import React from 'react';

const Navbar = () => {
  return (
    <header className="w-full font-sans">
      {/* Top bar: logo + search + free shipping */}
      <div className="bg-neutral-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 flex-wrap">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-neutral-900 font-extrabold text-xl">
              G
            </span>
            <span className="text-white font-extrabold text-2xl tracking-wide">LEGEND</span>
          </a>

          {/* Search bar */}
          <div className="flex-1 min-w-[220px] max-w-xl order-3 md:order-2 basis-full md:basis-auto">
            <div className="flex w-full rounded-full overflow-hidden bg-white">
              <input
                type="text"
                placeholder="Search entire store here ..."
                className="flex-1 min-w-0 px-5 py-3 text-sm text-neutral-700 placeholder-neutral-400 outline-none bg-transparent"
              />
              <button
                type="button"
                aria-label="Search"
                className="bg-yellow-400 hover:bg-yellow-500 px-6 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Free shipping */}
          <div className="flex items-center gap-2 text-white whitespace-nowrap shrink-0 order-2 md:order-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v8H3V7zm11 3h3l3 3v2h-6v-5zM5.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            <span className="font-semibold text-sm">Free Shipping On Orders $50+</span>
          </div>
        </div>
      </div>

      {/* Bottom bar: nav links + icons */}
      <div className="bg-neutral-800">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap">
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

          <div className="flex items-center gap-5 py-4">
            <button type="button" aria-label="Refresh" className="text-white hover:text-yellow-400 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>

            <button type="button" aria-label="Wishlist" className="relative text-white hover:text-yellow-400 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"
                />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] leading-none w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <button type="button" aria-label="Cart" className="relative text-white hover:text-yellow-400 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                />
                <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] leading-none w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
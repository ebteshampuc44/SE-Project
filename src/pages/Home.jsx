import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { newArrivals, bestSellerProducts, featuredProducts } from '../data/products';
import Toast from '../components/Toast';

const slides = [
  {
    image: 'https://i.ibb.co.com/yBM6Wx31/1.webp',
    eyebrow: 'Up To 60% Off & Free Shipping',
    heading: 'Wireless Headphones Reinvented',
    description:
      'The power and performance of both a 40mm and 30mm neodymium driver in each earcup!',
  },
  {
    image: 'https://i.ibb.co.com/sv0zm34q/2.webp',
    eyebrow: 'Portable Bluetooth',
    heading: 'Speaker With Subwoofer',
    description:
      'Professional portable Bluetooth speakers with subwoofer, USB & FM.',
  },
];

const SLIDE_INTERVAL = 3000;

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  // Add to Cart function
  const handleAddToCart = (product, quantity = 1) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    setToast({
      message: 'Your item has been added successfully.',
      type: 'success'
    });
  };

  // Add to Wishlist function
  const handleAddToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const exists = wishlist.some(item => item.id === product.id);
    
    if (!exists) {
      wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      window.dispatchEvent(new Event('wishlistUpdated'));
      
      setToast({
        message: 'Your favorite item has been added successfully.',
        type: 'success'
      });
    } else {
      setToast({
        message: 'This item is already in your wishlist.',
        type: 'info'
      });
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <section className="relative w-full overflow-hidden bg-neutral-900 font-sans">
        <div className="relative w-full min-h-[300px] sm:min-h-[420px] aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/6]">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.heading}
                className="absolute inset-0 w-full h-full object-contain sm:object-cover bg-neutral-900"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
              <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
                <div
                  className={`max-w-xl text-white transition-all duration-700 ease-out delay-150 ${
                    index === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  <p className="text-yellow-400 font-bold uppercase tracking-wide text-[10px] sm:text-sm mb-2 sm:mb-3">
                    {slide.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase leading-tight mb-2 sm:mb-4">
                    {slide.heading}
                  </h2>
                  <p className="text-neutral-200 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 max-w-xs sm:max-w-md">
                    {slide.description}
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 bg-white text-neutral-900 font-bold uppercase text-[10px] sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full hover:bg-yellow-400 transition-colors"
                  >
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                      />
                      <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-colors z-20"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-colors z-20"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 sm:h-2.5 rounded-full transition-all ${
                  index === current ? 'bg-yellow-400 w-4 sm:w-6' : 'bg-white/60 w-1.5 sm:w-2.5'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <FeatureStrip />
      <PromoBanners />
      
      {/* New Arrivals with Add to Cart and Wishlist */}
      <NewArrivals handleAddToCart={handleAddToCart} handleAddToWishlist={handleAddToWishlist} />
      
      {/* Best Seller with Add to Cart and Wishlist */}
      <BestSeller handleAddToCart={handleAddToCart} handleAddToWishlist={handleAddToWishlist} />
      
      <SaleBanner />
      <LatestBlog />
      
      {/* Featured Products with Add to Cart and Wishlist */}
      <FeaturedProducts handleAddToCart={handleAddToCart} handleAddToWishlist={handleAddToWishlist} />
      
      <PaymentService />
    </>
  );
};

const features = [
  {
    icon: 'https://i.ibb.co.com/mrFgs6nM/block-home1-70x60.png',
    label: 'Five - Star Support',
  },
  {
    icon: 'https://i.ibb.co.com/rfbfz6Xz/block1-home1-70x60.png',
    label: 'No - Hassle Returns',
  },
  {
    icon: 'https://i.ibb.co.com/Q7Pvy6Pn/block2-home1-70x60.webp',
    label: 'Socially Conscious',
  },
];

const FeatureStrip = () => (
  <section className="w-full bg-white font-sans">
    <div className="max-w-6xl mx-auto flex flex-row items-stretch justify-center divide-x divide-neutral-200 py-4 sm:py-10 px-2 sm:px-6">
      {features.map((feature) => (
        <div
          key={feature.label}
          className="flex flex-col items-center justify-center gap-1 sm:gap-4 px-1 sm:px-4 md:px-12 py-2 sm:py-6 flex-1"
        >
          <img
            src={feature.icon}
            alt={feature.label}
            className="w-6 h-6 sm:w-11 sm:h-11 object-contain"
          />
          <span className="text-neutral-900 font-bold uppercase tracking-wide text-[8px] sm:text-sm text-center leading-tight">
            {feature.label}
          </span>
        </div>
      ))}
    </div>
  </section>
);

const banners = [
  {
    image: 'https://i.ibb.co.com/zL3BnYp/block3-home1.webp',
  },
  {
    image: 'https://i.ibb.co.com/chhGGtDh/block4-home1.webp',
  },
];

const PromoBanners = () => (
  <section className="w-full bg-white font-sans pb-6 sm:pb-10 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
      {banners.map((banner, index) => (
        <div
          key={index}
          className="relative w-full h-48 sm:h-64 md:h-80 overflow-hidden group bg-neutral-100"
        >
          <img
            src={banner.image}
            alt={`Promo banner ${index + 1}`}
            className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  </section>
);

// Updated NewArrivals with Add to Cart and Wishlist
const NewArrivals = ({ handleAddToCart, handleAddToWishlist }) => (
  <section className="w-full bg-white font-sans py-10 sm:py-14 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 sm:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-neutral-900">
          <span className="text-yellow-400">N</span>ew Arrivals
        </h2>
        <div className="w-10 sm:w-14 h-0.5 bg-yellow-400 mt-2 sm:mt-3" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 gap-y-6 sm:gap-y-10">
        {newArrivals.map((product) => (
          <div key={product.id} className="group block">
            <Link to={`/product/${product.id}`}>
              <div className="relative w-full h-40 sm:h-52 md:h-60 overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 opacity-100 group-hover:opacity-0"
                />
                <img
                  src={product.hoverImage}
                  alt={`${product.name} alternate view`}
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />
              </div>
            </Link>

            <div className="mt-2 sm:mt-4">
              <Link to={`/product/${product.id}`}>
                <h3 className="text-neutral-900 font-semibold text-[10px] sm:text-sm md:text-base mb-1 sm:mb-2 truncate">
                  {product.name}
                </h3>
              </Link>
              <p className="text-[10px] sm:text-sm md:text-base">
                <span className="text-neutral-900 font-bold">${product.price.toFixed(2)}</span>
              </p>

              <div className="flex items-center gap-1.5 sm:gap-3 mt-2 sm:mt-4 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <button
                  onClick={() => handleAddToCart(product)}
                  type="button"
                  aria-label="Add to cart"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                    />
                    <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleAddToWishlist(product)}
                  type="button"
                  aria-label="Add to wishlist"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Compare"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Quick view"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Updated BestSeller with Add to Cart and Wishlist
const BestSeller = ({ handleAddToCart, handleAddToWishlist }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [productsPerView, setProductsPerView] = useState(4);

  useEffect(() => {
    const updateProductsPerView = () => {
      if (window.innerWidth < 640) {
        setProductsPerView(2);
      } else if (window.innerWidth < 1024) {
        setProductsPerView(3);
      } else {
        setProductsPerView(4);
      }
    };

    updateProductsPerView();
    window.addEventListener('resize', updateProductsPerView);
    return () => window.removeEventListener('resize', updateProductsPerView);
  }, []);

  const totalSlides = Math.ceil(bestSellerProducts.length / productsPerView);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  return (
    <section className="w-full bg-white font-sans py-10 sm:py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 sm:mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-neutral-900">
            <span className="text-yellow-400">B</span>est Seller
          </h2>
          <div className="w-10 sm:w-14 h-0.5 bg-yellow-400 mt-2 sm:mt-3" />
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out gap-3 sm:gap-4 md:gap-6"
            style={{ transform: `translateX(-${currentIndex * (100 / totalSlides)}%)` }}
          >
            {bestSellerProducts.map((product) => (
              <div
                key={product.id}
                className={`min-w-[calc(50%-6px)] sm:min-w-[calc(33.333%-11px)] lg:min-w-[calc(25%-18px)] group flex-shrink-0 block`}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative w-full h-40 sm:h-52 md:h-60 overflow-hidden bg-neutral-100 rounded-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-contain p-2 sm:p-4 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="mt-2 sm:mt-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-neutral-900 font-semibold text-[10px] sm:text-sm md:text-base mb-1 sm:mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-[10px] sm:text-sm md:text-base">
                    <span className="text-neutral-900 font-bold">${product.price.toFixed(2)}</span>
                  </p>

                  <div className="flex items-center gap-1.5 sm:gap-3 mt-2 sm:mt-4 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button
                      onClick={() => handleAddToCart(product)}
                      type="button"
                      aria-label="Add to cart"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                        />
                        <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleAddToWishlist(product)}
                      type="button"
                      aria-label="Add to wishlist"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Compare"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Quick view"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SaleBanner = () => (
  <section className="relative w-full overflow-hidden bg-neutral-900 font-sans">
    <div className="relative w-full min-h-[300px] sm:min-h-[420px] aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/6]">
      <img
        src="https://i.ibb.co.com/kVXw5j67/Chat-GPT-Image-Jul-3-2026-02-09-28-PM.png"
        alt="Apple Watch Series 2 Sale"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
        <div className="max-w-xl text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase leading-tight mb-0.5 sm:mb-1">
            Apple Watch
          </h2>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase leading-tight mb-4 sm:mb-6">
            Series 2 <span className="text-yellow-400">Sale</span>
          </h2>
          <ul className="space-y-1.5 sm:space-y-3 mb-4 sm:mb-8">
            <li className="flex items-start gap-2 sm:gap-3 text-neutral-200 text-[10px] sm:text-sm md:text-base">
              <span className="mt-1.5 sm:mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              Built-in GPS for accurate pace and distance tracking
            </li>
            <li className="flex items-start gap-2 sm:gap-3 text-neutral-200 text-[10px] sm:text-sm md:text-base">
              <span className="mt-1.5 sm:mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              Water resistant to 50 meters — swim with it
            </li>
            <li className="flex items-start gap-2 sm:gap-3 text-neutral-200 text-[10px] sm:text-sm md:text-base hidden sm:flex">
              <span className="mt-1.5 sm:mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              Bright Retina display with Force Touch
            </li>
            <li className="flex items-start gap-2 sm:gap-3 text-neutral-200 text-[10px] sm:text-sm md:text-base hidden sm:flex">
              <span className="mt-1.5 sm:mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              Dual-core processor for faster performance
            </li>
            <li className="flex items-start gap-2 sm:gap-3 text-neutral-200 text-[10px] sm:text-sm md:text-base">
              <span className="mt-1.5 sm:mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
              Heart rate monitor and activity tracking
            </li>
          </ul>
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-yellow-400 text-neutral-900 font-bold uppercase text-[10px] sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full hover:bg-yellow-300 transition-colors"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
              />
              <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Shop Now
          </button>
        </div>
      </div>
    </div>
  </section>
);

const blogPosts = [
  {
    image: 'https://i.ibb.co.com/Qvkwp4Yq/blog1.webp',
    date: '02MAY, 2017',
    title: 'Sony Is Bringing Its Awesome Stabilized 4K Action Cam To...',
  },
  {
    image: 'https://i.ibb.co.com/jPJ5z4pJ/blog2.webp',
    date: '02MAY, 2017',
    title: 'NFL Bans Players From Wearing Beats Headphones On Camera',
  },
  {
    image: 'https://i.ibb.co.com/cXVtKXwP/blog3.webp',
    date: '02MAY, 2017',
    title: 'New Music Friday: NERVO, Die Antwoord, Ariana Grande...',
  },
];

const LatestBlog = () => (
  <section className="w-full bg-neutral-100 font-sans py-10 sm:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="mb-6 sm:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-neutral-900">
          <span className="text-yellow-400">L</span>atest Blog
        </h2>
        <div className="w-10 sm:w-14 h-0.5 bg-yellow-400 mt-2 sm:mt-3" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {blogPosts.map((post, index) => (
          <div key={index} className="bg-white group cursor-pointer">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="bg-neutral-900 px-4 sm:px-5 py-2 sm:py-3">
              <span className="text-yellow-400 text-[10px] sm:text-xs font-bold uppercase tracking-wide">
                {post.date}
              </span>
            </div>
            <div className="px-4 sm:px-5 py-4 sm:py-6">
              <h3 className="text-neutral-800 font-bold text-sm sm:text-base leading-snug group-hover:text-yellow-500 transition-colors">
                {post.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Updated FeaturedProducts with Add to Cart and Wishlist
const FeaturedProducts = ({ handleAddToCart, handleAddToWishlist }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [productsPerView, setProductsPerView] = useState(6);

  useEffect(() => {
    const updateProductsPerView = () => {
      if (window.innerWidth < 640) {
        setProductsPerView(2);
      } else if (window.innerWidth < 1024) {
        setProductsPerView(3);
      } else {
        setProductsPerView(6);
      }
    };

    updateProductsPerView();
    window.addEventListener('resize', updateProductsPerView);
    return () => window.removeEventListener('resize', updateProductsPerView);
  }, []);

  const totalSlides = Math.ceil(featuredProducts.length / productsPerView);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section className="w-full bg-white font-sans py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-neutral-900">
            <span className="text-yellow-400">F</span>eatured Products
          </h2>
          <div className="w-10 sm:w-14 h-0.5 bg-yellow-400 mt-2 sm:mt-3" />
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out gap-4 sm:gap-6"
            style={{ transform: `translateX(-${currentIndex * (100 / totalSlides)}%)` }}
          >
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className={`min-w-[calc(50%-8px)] sm:min-w-[calc(33.333%-16px)] lg:min-w-[calc(16.666%-20px)] group flex-shrink-0 block`}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative w-full aspect-square overflow-hidden bg-neutral-50 rounded-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-contain p-3 sm:p-5 transition-opacity duration-300 group-hover:opacity-0"
                    />
                    <img
                      src={product.hoverImage}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-contain p-3 sm:p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>
                </Link>

                <div className="mt-3 sm:mt-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-neutral-900 font-semibold text-[11px] sm:text-sm md:text-base mb-1 sm:mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-[11px] sm:text-sm md:text-base">
                    <span className="text-neutral-900 font-bold">
                      ${product.price.toFixed(2)}
                    </span>
                  </p>
                  
                  <div className="flex items-center gap-1.5 sm:gap-3 mt-2 sm:mt-3 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button
                      onClick={() => handleAddToCart(product)}
                      type="button"
                      aria-label="Add to cart"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                        />
                        <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleAddToWishlist(product)}
                      type="button"
                      aria-label="Add to wishlist"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Compare"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Quick view"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous products"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors z-10"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next products"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors z-10"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {totalSlides > 1 && (
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-yellow-400 w-6' : 'bg-neutral-300 w-2 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const paymentMethods = [
  {
    icon: 'https://i.ibb.co.com/27kjdcKv/bkash.png',
    label: 'বিকাশ',
  },
  {
    icon: 'https://i.ibb.co.com/84xHvm3X/nogod.png',
    label: 'নগদ',
  },
  {
    icon: 'https://i.ibb.co.com/YTfNjKX2/rocket.png',
    label: 'রকেট',
  },
  {
    icon: 'https://i.ibb.co.com/Pz9h7v7p/cash-on-delivery.png',
    label: 'ক্যাশ অন ডেলিভারি',
  },
];

const PaymentService = () => (
  <section className="w-full bg-white font-sans py-10 sm:py-16 border-t border-neutral-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="mb-6 sm:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-neutral-900">
          <span className="text-yellow-400">O</span>ur Payment Service
        </h2>
        <div className="w-10 sm:w-14 h-0.5 bg-yellow-400 mt-2 sm:mt-3" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
        {paymentMethods.map((method) => (
          <div
            key={method.label}
            className="flex flex-col items-center justify-center gap-2 sm:gap-3 w-28 sm:w-36 px-4 py-4 sm:py-6 rounded-xl border border-neutral-200 hover:border-yellow-400 hover:shadow-md transition-all"
          >
            <img
              src={method.icon}
              alt={method.label}
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <span className="text-neutral-700 font-semibold text-[10px] sm:text-xs text-center">
              {method.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Home;
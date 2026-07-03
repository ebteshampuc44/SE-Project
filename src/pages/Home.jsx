import React, { useState, useEffect } from 'react';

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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <>
    <section className="relative w-full overflow-hidden bg-neutral-900 font-sans">
      <div className="relative w-full min-h-[420px] aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/6]">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Banner image */}
            <img
              src={slide.image}
              alt={slide.heading}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark gradient so text stays readable over any banner */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

            {/* Sliding text content */}
            <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
              <div
                className={`max-w-xl text-white transition-all duration-700 ease-out delay-150 ${
                  index === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <p className="text-yellow-400 font-bold uppercase tracking-wide text-sm mb-3">
                  {slide.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase leading-tight mb-4">
                  {slide.heading}
                </h2>
                <p className="text-neutral-200 text-sm md:text-base mb-6 max-w-md">
                  {slide.description}
                </p>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 bg-white text-neutral-900 font-bold uppercase text-sm px-7 py-3.5 rounded-full hover:bg-yellow-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous banner"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors z-20"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next banner"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors z-20"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                index === current ? 'bg-yellow-400 w-6' : 'bg-white/60 w-2.5'
              }`}
            />
          ))}
        </div>
      </div>
    </section>

    {/* Feature strip */}
    <FeatureStrip />

    {/* Promo banners */}
    <PromoBanners />

    {/* New arrivals */}
    <NewArrivals />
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
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-stretch justify-center divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 py-10 px-6">
      {features.map((feature) => (
        <div
          key={feature.label}
          className="flex flex-col items-center justify-center gap-4 px-4 sm:px-12 py-6 sm:py-0"
        >
          <img
            src={feature.icon}
            alt={feature.label}
            className="w-11 h-11 object-contain"
          />
          <span className="text-neutral-900 font-bold uppercase tracking-wide text-sm">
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
  <section className="w-full bg-white font-sans pb-10 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      {banners.map((banner, index) => (
        <div
          key={index}
          className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden group bg-neutral-100"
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

const newArrivals = [
  {
    image: 'https://i.ibb.co.com/DHkKx6nG/premium-headphones1.webp',
    hoverImage: 'https://i.ibb.co.com/qXRmNDD/premium-headphones2.webp',
    discount: '-10%',
    name: 'Letraset Sheets',
    price: 180,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/wrMV3f6K/radio-image1.webp',
    hoverImage: 'https://i.ibb.co.com/GfC0RbV8/radio-image2.webp',
    discount: '-20%',
    name: 'Donec Ac Tempus',
    price: 160,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/xSwSwTMd/neckband-img1.webp',
    hoverImage: 'https://i.ibb.co.com/8DBtS3ZZ/neckband-img2.webp',
    discount: '-70%',
    name: 'Proin Lectus Ipsum',
    price: 60,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/RGkg58cK/headphone-img1.webp',
    hoverImage: 'https://i.ibb.co.com/wZvm0Ng5/headphone-img2.webp',
    discount: '-10%',
    name: 'Primis In Faucibus',
    price: 180,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/7xq84BwJ/monitor-img1.webp',
    hoverImage: 'https://i.ibb.co.com/931K886V/monitor-img2.webp',
    discount: '-15%',
    name: 'Vestibulum Ante',
    price: 170,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/23VcvmsX/dslr-img1.webp',
    hoverImage: 'https://i.ibb.co.com/NnTppPg2/dslr-img2.webp',
    discount: '-25%',
    name: 'Aenean Commodo',
    price: 150,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/zVmPmS06/laptop-img1.webp',
    hoverImage: 'https://i.ibb.co.com/SX71Q6F3/laptop-img2.webp',
    discount: '-30%',
    name: 'Curabitur Blandit',
    price: 140,
    originalPrice: 200,
  },
  {
    image: 'https://i.ibb.co.com/Q3XkHVdk/Iphone-img1.webp',
    hoverImage: 'https://i.ibb.co.com/7tqGHtrw/Iphone-img2.webp',
    discount: '-5%',
    name: 'Sociis Natoque',
    price: 190,
    originalPrice: 200,
  },
];

const NewArrivals = () => (
  <section className="w-full bg-white font-sans py-14 px-6">
    <div className="max-w-6xl mx-auto">
      {/* Heading */}
      <div className="mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide text-neutral-900">
          <span className="text-yellow-400">N</span>ew Arrivals
        </h2>
        <div className="w-14 h-0.5 bg-yellow-400 mt-3" />
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {newArrivals.map((product) => (
          <div key={product.name} className="group">
            {/* Image with discount ribbon + hover swap */}
            <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-white">
              <span
                className="absolute top-0 left-0 z-10 bg-red-500 text-white text-xs font-bold px-4 py-1.5"
                style={{ clipPath: 'polygon(0 0, 100% 0, 78% 100%, 0% 100%)' }}
              >
                {product.discount}
              </span>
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

            {/* Info */}
            <div className="mt-4">
              <h3 className="text-neutral-900 font-semibold text-sm sm:text-base mb-2">
                {product.name}
              </h3>
              <p className="text-sm sm:text-base">
                <span className="text-red-500 font-bold">${product.price.toFixed(2)}</span>{' '}
                <span className="text-neutral-400 line-through ml-1">
                  ${product.originalPrice.toFixed(2)}
                </span>
              </p>

              {/* Hover action icons */}
              <div className="flex items-center gap-3 mt-4 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <button
                  type="button"
                  aria-label="Add to cart"
                  className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106"
                    />
                    <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Add to wishlist"
                  className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
                  className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
                  className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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

export default Home;
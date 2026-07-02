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
  );
};

export default Home;
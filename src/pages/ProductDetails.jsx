import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/products';
import ImageZoom from '../components/ImageZoom';
import Toast from '../components/Toast';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState([
    { id: 1, name: 'John D.', rating: 5, comment: 'Amazing quality! Fast shipping.', date: '2026-07-10' },
    { id: 2, name: 'Sarah K.', rating: 4, comment: 'Good product, but the color is slightly different.', date: '2026-07-08' },
  ]);
  const [newReview, setNewReview] = useState({ name: '', rating: 0, comment: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [toast, setToast] = useState(null);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center font-sans">
        <h2 className="text-2xl font-bold text-neutral-900 mb-3">Product not found</h2>
        <Link to="/" className="text-yellow-600 font-semibold hover:underline">
          &larr; Back to home
        </Link>
      </div>
    );
  }

  const gallery = [product.image, product.hoverImage, product.image, product.hoverImage].filter(Boolean);
  const colors = ['Black', 'Blue'];
  const regularPrice = product.price * 1.09;
  const savings = 40;

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.name.trim() === '' || newReview.comment.trim() === '' || newReview.rating === 0) return;
    setReviews([{ id: Date.now(), ...newReview, date: new Date().toISOString().slice(0, 10) }, ...reviews]);
    setNewReview({ name: '', rating: 0, comment: '' });
    setHoverRating(0);
  };

  const avgRating = reviews.length ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1) : 0;

  // Add to Cart function
  const handleAddToCart = () => {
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
        quantity: quantity,
        color: colors[selectedColor]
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
  const handleAddToWishlist = () => {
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

  // Star Rating Component for Review Form
  const StarRating = ({ rating, hoverRating, onRatingChange, onHoverChange }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            onMouseEnter={() => onHoverChange(star)}
            onMouseLeave={() => onHoverChange(0)}
            className="focus:outline-none transition-transform hover:scale-110"
            aria-label={`Rate ${star} stars`}
          >
            <svg
              className="w-8 h-8 sm:w-9 sm:h-9"
              fill={star <= (hoverRating || rating) ? '#FBBF24' : 'none'}
              stroke={star <= (hoverRating || rating) ? '#F59E0B' : '#D1D5DB'}
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0l-4.725 2.885a.562.562 0 01-.84-.61l1.285-5.385a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
              />
            </svg>
          </button>
        ))}
        {rating > 0 && (
          <span className="ml-2 text-sm font-semibold text-yellow-600">{rating} / 5</span>
        )}
      </div>
    );
  };

  // Star display component for reviews
  const ReviewStars = ({ rating }) => {
    return (
      <div className="flex text-yellow-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className="w-4 h-4" fill={star <= rating ? '#FBBF24' : 'none'} stroke={star <= rating ? '#F59E0B' : '#D1D5DB'} strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0l-4.725 2.885a.562.562 0 01-.84-.61l1.285-5.385a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white font-sans">
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500 mb-6 flex-wrap">
          <Link to="/" className="hover:text-yellow-600">Home</Link>
          <span>/</span>
          <span className="hover:text-yellow-600 cursor-pointer">All Products</span>
          <span>/</span>
          <span className="text-neutral-800 font-medium">{product.name}</span>
        </nav>

        {/* 50/50 Product Card with Thumbnails on the side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-neutral-100">
          {/* Left Side: Main Image + Zoom + Thumbnails beside */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Thumbnails - Left side on desktop, top on mobile */}
            <div className="flex sm:flex-col gap-2 order-2 sm:order-1 overflow-x-auto sm:overflow-y-auto sm:max-h-[500px]">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg border-2 overflow-hidden transition-all bg-white ${
                    selectedImage === i 
                      ? 'border-yellow-400 shadow-md' 
                      : 'border-neutral-200 hover:border-yellow-300'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${i + 1}`} className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>

            {/* Main Image with Zoom */}
            <div className="flex-1 order-1 sm:order-2">
              <ImageZoom src={gallery[selectedImage] || product.image} alt={product.name} />
              <p className="text-[11px] text-neutral-400 mt-3">
                N.B. Image may differ from the actual product's layout, color, size & dimension.
              </p>
            </div>
          </div>

          {/* Right Side: Product Details */}
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 leading-snug mb-1">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-2">
              <ReviewStars rating={5} />
              <span className="text-sm text-neutral-500">{reviews.length} reviews</span>
              <span className="text-xs text-green-600 font-medium ml-2">In Stock</span>
            </div>

            <p className="text-xs text-neutral-400 mb-3">Product Id: {String(product.id).padStart(6, '0')}</p>

            <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 mb-4">
              <p className="text-xs text-neutral-500 mb-1">Special Price</p>
              <p className="text-2xl font-bold text-neutral-900 mb-1">${product.price.toFixed(2)}</p>
              <p className="text-yellow-600 text-xs font-semibold mb-2">Save Extra ${savings.toFixed(2)} on online order</p>
              <p className="text-xs text-neutral-500">Regular Price</p>
              <p className="text-sm text-neutral-400 line-through">${regularPrice.toFixed(2)}</p>
            </div>

            {/* Color variations */}
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">Color variations</p>
              <div className="flex gap-2">
                {colors.map((color, i) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(i)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      selectedColor === i
                        ? 'border-yellow-400 bg-yellow-50 text-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Controller with +/- icons */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="px-3 py-2 text-neutral-600 hover:bg-neutral-100 transition-colors text-lg font-medium"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold text-neutral-900">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="px-3 py-2 text-neutral-600 hover:bg-neutral-100 transition-colors text-lg font-medium"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                type="button"
                className="flex-1 h-11 bg-neutral-900 hover:bg-yellow-400 hover:text-neutral-900 text-white font-bold uppercase text-sm rounded-lg transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={handleAddToWishlist}
                type="button"
                aria-label="Add to wishlist"
                className="w-11 h-11 shrink-0 rounded-lg border border-neutral-300 flex items-center justify-center text-neutral-500 hover:text-yellow-500 hover:border-yellow-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            {/* Short product information */}
            <div className="text-sm text-neutral-600 space-y-1 border-t pt-3 mt-2">
              <p><span className="font-semibold">Type:</span> Electronics</p>
              <p><span className="font-semibold">Connectivity:</span> Wireless</p>
              <p><span className="font-semibold">Warranty:</span> 12 Months</p>
            </div>
          </div>
        </div>

        {/* Product Details Section - Now in Table Format */}
        <div className="mt-12 bg-white rounded-2xl border border-neutral-200 overflow-hidden">
          <div className="bg-neutral-50 px-6 py-4 border-b border-neutral-200">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-yellow-400 rounded-full"></span>
              Product Details
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Brand</td>
                  <td className="px-6 py-3.5 text-neutral-800">LEGEND</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Model</td>
                  <td className="px-6 py-3.5 text-neutral-800">LGD-{String(product.id).padStart(4, '0')}</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Product Type</td>
                  <td className="px-6 py-3.5 text-neutral-800">Audio / Gadget</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Battery Capacity</td>
                  <td className="px-6 py-3.5 text-neutral-800">500 mAh</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Charging Plug</td>
                  <td className="px-6 py-3.5 text-neutral-800">USB-C</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Color</td>
                  <td className="px-6 py-3.5 text-neutral-800">{colors[selectedColor]}</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Warranty</td>
                  <td className="px-6 py-3.5 text-neutral-800">12 Months</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Material</td>
                  <td className="px-6 py-3.5 text-neutral-800">Aluminium / Plastic</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Dimensions</td>
                  <td className="px-6 py-3.5 text-neutral-800">7.5 x 3.2 x 2.1 in</td>
                </tr>
                <tr className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Weight</td>
                  <td className="px-6 py-3.5 text-neutral-800">0.45 lbs</td>
                </tr>
                <tr className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-3.5 font-semibold text-neutral-600 w-1/3 bg-neutral-50/30">Connectivity</td>
                  <td className="px-6 py-3.5 text-neutral-800">Bluetooth 5.2</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Review & Rating Section */}
        <div className="mt-10 bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-yellow-400 rounded-full"></span>
              Customer Reviews
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-neutral-900">{avgRating}</span>
              <ReviewStars rating={Math.round(avgRating)} />
              <span className="text-neutral-500 text-sm">({reviews.length} reviews)</span>
            </div>
          </div>

          {/* Review List */}
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
            {reviews.map(r => (
              <div key={r.id} className="border-b border-neutral-100 pb-4 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-neutral-800">{r.name}</span>
                  <span className="text-xs text-neutral-400">{r.date}</span>
                </div>
                <ReviewStars rating={r.rating} />
                <p className="text-sm text-neutral-700 mt-1">{r.comment}</p>
              </div>
            ))}
          </div>

          {/* Write Review Form with Enhanced Star Rating */}
          <form onSubmit={handleReviewSubmit} className="mt-6 bg-neutral-50 p-5 rounded-xl border border-neutral-200">
            <h3 className="font-bold text-neutral-800 mb-3">Write a review</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your name"
                value={newReview.name}
                onChange={e => setNewReview({ ...newReview, name: e.target.value })}
                className="px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
                required
              />
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-neutral-700">Rating:</span>
                <StarRating
                  rating={newReview.rating}
                  hoverRating={hoverRating}
                  onRatingChange={(rating) => setNewReview({ ...newReview, rating })}
                  onHoverChange={setHoverRating}
                />
              </div>
            </div>
            <textarea
              rows="2"
              placeholder="Write your review here..."
              value={newReview.comment}
              onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-sm mt-3 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
              required
            ></textarea>
            <button
              type="submit"
              className="mt-3 bg-yellow-400 hover:bg-yellow-500 text-neutral-900 font-bold px-6 py-2 rounded-lg transition-colors text-sm shadow-sm hover:shadow-md"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../components/Toast';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadCart();
    window.addEventListener('cartUpdated', loadCart);
    return () => window.removeEventListener('cartUpdated', loadCart);
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const item = cart.find(item => item.id === id);
    if (item) {
      item.quantity = newQuantity;
      localStorage.setItem('cart', JSON.stringify(cart));
      setCartItems(cart);
      window.dispatchEvent(new Event('cartUpdated'));
    }
  };

  const removeItem = (id) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const updatedCart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
    setToast({
      message: 'Item removed from cart successfully.',
      type: 'success'
    });
  };

  const clearCart = () => {
    localStorage.setItem('cart', JSON.stringify([]));
    setCartItems([]);
    window.dispatchEvent(new Event('cartUpdated'));
    setToast({
      message: 'Cart cleared successfully.',
      type: 'success'
    });
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-white font-sans min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <svg className="w-24 h-24 mx-auto text-neutral-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.875-4.788 2.231-7.43.075-.552-.371-1.02-.927-1.02H5.106M7.5 14.25L5.106 5.106" />
            <path d="M16.5 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM6.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Your cart is empty</h2>
          <p className="text-neutral-500 mb-6">Looks like you haven't added any items to your cart yet.</p>
          <Link to="/" className="inline-block bg-yellow-400 hover:bg-yellow-500 text-neutral-900 font-bold px-6 py-3 rounded-lg transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white font-sans min-h-screen py-8 sm:py-12">
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Shopping Cart</h1>
        <p className="text-neutral-500 text-sm mb-6">{getTotalItems()} items in your cart</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 bg-neutral-50 px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider border-b border-neutral-200">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-center">Total</div>
              </div>

              {cartItems.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-4 px-4 sm:px-6 py-4 border-b border-neutral-100 last:border-0 hover:bg-neutral-50/50 transition-colors items-center">
                  {/* Product Info */}
                  <div className="col-span-12 sm:col-span-6 flex items-center gap-3 sm:gap-4">
                    <Link to={`/product/${item.id}`} className="shrink-0">
                      <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-contain bg-neutral-50 rounded-lg p-2" />
                    </Link>
                    <div className="min-w-0">
                      <Link to={`/product/${item.id}`} className="text-sm sm:text-base font-semibold text-neutral-900 hover:text-yellow-600 transition-colors line-clamp-2">
                        {item.name}
                      </Link>
                      {item.color && <p className="text-xs text-neutral-500 mt-0.5">Color: {item.color}</p>}
                    </div>
                  </div>

                  {/* Price - Mobile label */}
                  <div className="col-span-4 sm:col-span-2 flex sm:block items-center gap-2">
                    <span className="sm:hidden text-xs text-neutral-500 font-medium">Price:</span>
                    <span className="text-sm font-semibold text-neutral-900">${item.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-4 sm:col-span-2 flex sm:block items-center gap-2">
                    <span className="sm:hidden text-xs text-neutral-500 font-medium">Qty:</span>
                    <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 sm:px-3 py-1 text-neutral-600 hover:bg-neutral-100 transition-colors text-lg font-medium"
                      >
                        −
                      </button>
                      <span className="w-8 sm:w-10 text-center font-semibold text-neutral-900 text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 sm:px-3 py-1 text-neutral-600 hover:bg-neutral-100 transition-colors text-lg font-medium"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="col-span-3 sm:col-span-2 flex sm:block items-center justify-between">
                    <span className="sm:hidden text-xs text-neutral-500 font-medium">Total:</span>
                    <span className="text-sm font-bold text-neutral-900">${(item.price * item.quantity).toFixed(2)}</span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="sm:hidden text-red-500 hover:text-red-700 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {/* Remove button - desktop */}
                  <div className="hidden sm:block col-span-1 text-right">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-4">
              <Link to="/" className="inline-flex items-center gap-2 px-6 py-2.5 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="px-6 py-2.5 border border-red-300 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-6 sticky top-6">
              <h2 className="text-lg font-bold text-neutral-900 mb-4">Order Summary</h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal ({getTotalItems()} items)</span>
                  <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="border-t border-neutral-200 pt-3 mt-3">
                  <div className="flex justify-between text-base font-bold text-neutral-900">
                    <span>Total</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 bg-yellow-400 hover:bg-yellow-500 text-neutral-900 font-bold py-3 rounded-lg transition-colors text-sm">
                Proceed to Checkout
              </button>

              <p className="text-xs text-neutral-500 text-center mt-3">
                Secure checkout · Free shipping on orders $50+
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
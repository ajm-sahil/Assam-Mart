import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import ProductArtVisual from '../components/ProductArtVisual.jsx';

const FREE_SHIPPING_THRESHOLD = 1499;
const FLAT_SHIPPING_FEE = 99;

export default function Cart() {
  const { items, cartCount, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const orderTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="cart-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Your Selection</span>
          <h1>Shopping Cart</h1>
          <p className="page-banner-subtitle">
            Review your selected Assamese goods. Cart items are stored temporarily
            in browser localStorage for this frontend prototype.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="cart-empty-card" role="status">
              <div className="cart-empty-icon" aria-hidden="true">
                <ShoppingBag size={28} />
              </div>
              <h2>Your shopping cart is empty</h2>
              <p>
                Explore Upper Assam teas, Sualkuchi Muga &amp; Eri silks, handwoven
                Gamosas, and bamboo crafts to begin your order.
              </p>
              <Link to="/products" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Left Column: Line Items */}
              <div className="cart-items-panel">
                <div className="cart-panel-header">
                  <h2 className="tabular-nums">
                    Bag Items ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                  </h2>
                  <button
                    type="button"
                    className="cart-clear-btn"
                    onClick={() => {
                      clearCart();
                      setCheckoutNotice(false);
                    }}
                  >
                    Clear Cart
                  </button>
                </div>

                <ul className="cart-items-list">
                  {items.map((item) => {
                    const itemKey = item.cartKey || item.id;
                    const lineTotal = item.price * item.quantity;
                    return (
                      <li key={itemKey} className="cart-item-row">
                        <Link to={`/products/${item.id}`} className="cart-item-thumb">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                            />
                          ) : item.artType ? (
                            <ProductArtVisual product={item} compact />
                          ) : null}
                        </Link>

                        <div className="cart-item-info">
                          <span className="cart-item-category">
                            {item.category}
                            {item.variant ? ` · ${item.variant}` : ''}
                          </span>
                          <h3 className="cart-item-title">
                            <Link to={`/products/${item.id}`}>{item.name}</Link>
                          </h3>
                          <p className="cart-item-unit-price tabular-nums">
                            Unit price: ₹{item.price.toLocaleString('en-IN')}
                          </p>
                        </div>

                        <div className="cart-item-controls">
                          <div
                            className="quantity-stepper"
                            aria-label={`Quantity for ${item.name}`}
                          >
                            <button
                              type="button"
                              className="stepper-btn"
                              onClick={() =>
                                updateQuantity(itemKey, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus size={15} aria-hidden="true" />
                            </button>
                            <span className="stepper-value tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="stepper-btn"
                              onClick={() =>
                                updateQuantity(itemKey, item.quantity + 1)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus size={15} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="cart-item-total tabular-nums">
                            ₹{lineTotal.toLocaleString('en-IN')}
                          </div>

                          <button
                            type="button"
                            className="cart-remove-btn"
                            onClick={() => removeFromCart(itemKey)}
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <Trash2 size={16} aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="cart-continue-row">
                  <Link to="/products" className="btn btn-secondary">
                    <ArrowLeft size={16} aria-hidden="true" />
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="cart-summary-card" aria-label="Order summary">
                <h2 className="cart-summary-title">Order Summary</h2>

                {remainingForFreeShipping > 0 ? (
                  <p className="cart-shipping-hint tabular-nums">
                    Add ₹{remainingForFreeShipping.toLocaleString('en-IN')} more for
                    complimentary shipping across India.
                  </p>
                ) : (
                  <p className="cart-shipping-hint is-qualified">
                    Your order qualifies for complimentary shipping across India.
                  </p>
                )}

                <dl className="cart-summary-rows">
                  <div className="cart-summary-row">
                    <dt>Subtotal ({cartCount} items)</dt>
                    <dd className="tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </dd>
                  </div>
                  <div className="cart-summary-row">
                    <dt>Estimated Shipping</dt>
                    <dd className="tabular-nums">
                      {shippingFee === 0
                        ? 'Free'
                        : `₹${shippingFee.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                  <div className="cart-summary-row is-total">
                    <dt>Total</dt>
                    <dd className="tabular-nums">
                      ₹{orderTotal.toLocaleString('en-IN')}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="btn btn-primary cart-checkout-btn"
                  onClick={() => setCheckoutNotice(true)}
                >
                  Proceed to Checkout
                </button>

                <p className="cart-prototype-note">
                  <Info size={15} className="cart-note-icon" aria-hidden="true" />
                  <span>
                    Temporary browser-side storage (localStorage) only. Backend
                    order processing is not connected in this frontend phase.
                  </span>
                </p>

                {checkoutNotice && (
                  <div className="cart-checkout-preview" role="status">
                    <strong>Checkout Preview</strong>
                    <p>
                      Order submission and payment gateway integration require a
                      backend API (planned for Spring Boot &amp; MySQL). Your{' '}
                      {cartCount} {cartCount === 1 ? 'item remains' : 'items remain'}{' '}
                      safely saved in your browser cart.
                    </p>
                  </div>
                )}
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

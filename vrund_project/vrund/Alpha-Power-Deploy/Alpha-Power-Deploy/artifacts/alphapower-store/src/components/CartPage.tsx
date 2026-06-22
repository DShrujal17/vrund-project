import { Minus, Plus, Trash2, ArrowLeft, ArrowRight, ShoppingBag, Shield, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const TRUST_ITEMS = [
  { icon: Truck, label: 'Free Shipping', sub: 'On orders over $65' },
  { icon: Shield, label: 'Secure Checkout', sub: '256-bit SSL encryption' },
  { icon: RotateCcw, label: '30-Day Returns', sub: 'Hassle-free returns' },
];

const SUGGESTED_PRODUCTS = [
  { id: 1, name: 'BeardForge Oil', price: 49.99, image: '/new_assets/products/beardforge/beardforge.png' },
  { id: 2, name: 'CORE Daily Multivitamin', price: 39.99, image: '/new_assets/products/core/core.png' },
  { id: 3, name: 'IGNITE Pre-Workout', price: 44.99, image: '/new_assets/products/ignite/ignite.png' },
];

export default function CartPage({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { items, removeItem, updateQty, addItem, subtotal, clearCart } = useCart();

  const shipping = subtotal >= 65 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen pt-[106px] bg-cream">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">

        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => onNavigate?.('shop')}
            className="flex items-center gap-2 text-sm font-medium text-forest-700 hover:text-forest-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 mb-1">Your Cart</h1>
        {items.length > 0 && (
          <p className="text-forest-600 text-sm mb-8">{items.length} item{items.length !== 1 ? 's' : ''}</p>
        )}

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full border-2 border-forest-200 flex items-center justify-center mb-6">
              <ShoppingBag className="w-9 h-9 text-forest-300" />
            </div>
            <h2 className="font-serif text-3xl text-forest-900 mb-3">Your cart is empty</h2>
            <p className="text-forest-500 text-sm mb-8 max-w-xs">Explore our collection to find what's right for you.</p>
            <button
              onClick={() => onNavigate?.('shop')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm bg-forest-900 text-white hover:opacity-90 transition-opacity"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 min-w-0">
              <div className="rounded-2xl overflow-hidden border border-forest-100 bg-white">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex gap-4 p-4 sm:p-5 ${idx < items.length - 1 ? 'border-b border-forest-100' : ''}`}
                  >
                    <button
                      onClick={() => onNavigate?.('product', item.id)}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-none bg-forest-50 hover:opacity-90 transition-opacity flex items-center justify-center p-2"
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          onClick={() => onNavigate?.('product', item.id)}
                          className="text-forest-900 font-semibold text-sm hover:text-forest-600 transition-colors text-left leading-snug"
                        >
                          {item.name}
                        </button>
                        <p className="text-forest-900 font-bold text-sm sm:text-base flex-none">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      {item.variant && <p className="text-forest-400 text-xs mt-0.5">{item.variant}</p>}
                      <p className="text-forest-400 text-xs mt-1">${item.price.toFixed(2)} each</p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 border border-forest-200 rounded-full px-1 py-0.5">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center text-forest-500 hover:text-forest-900">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-forest-900 font-medium text-sm w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center text-forest-500 hover:text-forest-900">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="flex items-center gap-1 text-xs text-forest-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-end">
                <button onClick={clearCart} className="text-xs text-forest-400 hover:text-red-500 transition-colors underline underline-offset-2">
                  Clear cart
                </button>
              </div>

              <div className="mt-10">
                <h3 className="font-serif text-xl sm:text-2xl text-forest-900 mb-4">You Might Also Like</h3>
                <div className="grid grid-cols-3 gap-3">
                  {SUGGESTED_PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => addItem({ id: p.id, name: p.name, price: p.price, image: p.image })}
                      className="group text-left rounded-xl overflow-hidden border border-forest-100 bg-white hover:shadow-md transition-shadow"
                    >
                      <div className="aspect-square overflow-hidden bg-forest-50 flex items-center justify-center p-3">
                        <img src={p.image} alt={p.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                      </div>
                      <div className="p-3">
                        <p className="text-forest-900 font-medium text-xs leading-snug">{p.name}</p>
                        <p className="text-forest-500 text-xs mt-1">${p.price.toFixed(2)}</p>
                        <span className="inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-forest-900 text-white opacity-0 group-hover:opacity-100 transition-opacity">Add</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:w-[340px] xl:w-[360px] flex-none">
              <div className="rounded-2xl p-5 sm:p-6 border border-forest-100 bg-white sticky top-[120px]">
                <h3 className="font-serif text-xl text-forest-900 mb-5">Order Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-forest-500">Subtotal</span>
                    <span className="text-forest-900 font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-forest-500">Shipping</span>
                    {shipping === 0 ? (
                      <span className="font-medium text-lime">Free</span>
                    ) : (
                      <span className="text-forest-900 font-medium">${shipping.toFixed(2)}</span>
                    )}
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-forest-400">Add ${(65 - subtotal).toFixed(2)} more for free shipping</p>
                  )}
                  <div className="h-px bg-forest-100" />
                  <div className="flex justify-between">
                    <span className="text-forest-900 font-semibold">Total</span>
                    <span className="text-forest-900 font-bold text-lg">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-5">
                  <input
                    type="text"
                    placeholder="Discount code"
                    className="flex-1 px-4 py-2.5 rounded-full border border-forest-200 text-sm outline-none focus:border-forest-400 transition-colors"
                  />
                  <button className="px-4 py-2.5 rounded-full border border-forest-200 text-sm font-medium text-forest-700 hover:bg-forest-50 transition-colors">
                    Apply
                  </button>
                </div>

                <button
                  onClick={() => onNavigate?.('checkout')}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-sm bg-forest-900 text-white hover:bg-forest-800 transition-colors"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-5 space-y-3">
                  {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-forest-50 flex items-center justify-center flex-none">
                        <Icon className="w-4 h-4 text-forest-700" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-forest-900">{label}</p>
                        <p className="text-xs text-forest-400">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal, totalItems } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 bg-black/55 z-[70] backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 38 }}
            className="fixed top-0 right-0 h-full w-full max-w-[420px] z-[80] flex flex-col shadow-2xl"
            style={{ backgroundColor: '#0B1120' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-white" />
                <h2 className="text-lg font-medium text-white">Your Cart</h2>
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key="count"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: '#2563EB', color: '#ffffff' }}
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <motion.button
                onClick={closeCart}
                whileTap={{ scale: 0.88 }}
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center h-full gap-5 px-6 text-center"
                >
                  <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-white/30" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Your cart is empty</p>
                    <p className="text-white/50 text-sm">Add some products to get started.</p>
                  </div>
                  <motion.button
                    onClick={() => { closeCart(); onNavigate?.('shop'); }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm"
                    style={{ backgroundColor: '#2563EB', color: '#ffffff' }}
                  >
                    Browse Products
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ) : (
                <ul className="divide-y divide-white/8 px-6">
                  <AnimatePresence>
                    {items.map((item, i) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="py-5 flex gap-4"
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-none bg-white p-1 flex items-center justify-center">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-white font-medium text-sm leading-snug">{item.name}</p>
                              {item.variant && (
                                <p className="text-white/40 text-xs mt-0.5">{item.variant}</p>
                              )}
                            </div>
                            <motion.button
                              onClick={() => removeItem(item.id)}
                              whileHover={{ scale: 1.1, color: '#f87171' }}
                              whileTap={{ scale: 0.88 }}
                              className="flex-none p-1.5 text-white/30 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 border border-white/15 rounded-full px-1 py-0.5">
                              <motion.button
                                onClick={() => updateQty(item.id, item.quantity - 1)}
                                whileTap={{ scale: 0.8 }}
                                className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </motion.button>
                              <span className="text-white text-sm font-medium w-6 text-center">{item.quantity}</span>
                              <motion.button
                                onClick={() => updateQty(item.id, item.quantity + 1)}
                                whileTap={{ scale: 0.8 }}
                                className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </motion.button>
                            </div>
                            <p className="text-white font-semibold text-sm">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-white/10 px-6 py-5 space-y-4"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Subtotal</span>
                    <span className="text-white font-semibold text-base">${subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-white/40 text-xs">Shipping & taxes calculated at checkout</p>
                  <motion.button
                    onClick={() => { closeCart(); onNavigate?.('cart'); }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm"
                    style={{ backgroundColor: '#2563EB', color: '#ffffff' }}
                  >
                    View Cart & Checkout
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <button
                    onClick={closeCart}
                    className="w-full py-3 rounded-full text-sm text-white/60 hover:text-white border border-white/15 hover:border-white/30 transition-colors active:scale-[0.98]"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import { CartItem, CategoryFilter, OrderReceipt, Product } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { SupportSection } from './components/SupportSection';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'sl_electronics_cart_v1';
const LAST_ORDER_KEY = 'sl_electronics_last_order_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_ORDER_KEY);
      return saved ? (JSON.parse(saved) as OrderReceipt) : null;
    } catch {
      return null;
    }
  });

  const [activeView, setActiveView] = useState<'store' | 'checkout'>('store');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    variantLabel?: string,
    unitPrice?: number,
    qty = 1
  ) => {
    const resolvedVariant = variantLabel ?? product.variants[0].label;
    const resolvedPrice = unitPrice ?? product.price + product.variants[0].priceDelta;
    const key = `${product.id}__${resolvedVariant}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          variantLabel: resolvedVariant,
          unitPrice: resolvedPrice,
          quantity: qty,
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleNavigateView = (view: 'store' | 'checkout', anchorId?: string) => {
    setActiveView(view);
    if (view === 'checkout') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (anchorId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  };

  const handleOrderComplete = (receipt: OrderReceipt) => {
    setCart([]);
    setLastReceipt(receipt);
    try {
      window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(receipt));
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111317]">
      <Navbar
        cartCount={totalCartCount}
        activeView={activeView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateView={handleNavigateView}
      />

      <main className="flex-1">
        {activeView === 'store' ? (
          <>
            <Hero
              onBrowseCatalog={() => handleNavigateView('store', 'catalog')}
              onContactSupport={() => handleNavigateView('store', 'support')}
            />
            <CatalogSection
              products={PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onQuickAdd={(product) => handleAddToCart(product)}
              onInspectProduct={(product) => setInspectedProduct(product)}
            />
            <SupportSection />
          </>
        ) : (
          <CheckoutView
            items={cart}
            onBackToStore={() => handleNavigateView('store', 'catalog')}
            onOrderComplete={handleOrderComplete}
            lastReceipt={lastReceipt}
          />
        )}
      </main>

      <Footer
        onSelectCategory={setSelectedCategory}
        onNavigateView={handleNavigateView}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          handleNavigateView('checkout');
        }}
      />
    </div>
  );
}

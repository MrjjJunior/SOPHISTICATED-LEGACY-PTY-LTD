import { CategoryFilter } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
  onNavigateView: (view: 'store' | 'checkout', anchorId?: string) => void;
}

export function Footer({ onSelectCategory, onNavigateView }: FooterProps) {
  const year = new Date().getFullYear();

  const jumpToCategory = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    onNavigateView('store', 'catalog');
  };

  return (
    <footer className="bg-[#111317] text-[#E2E5E9] border-t border-[#232730]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#232730]">
          <div className="sm:col-span-2">
            <p className="font-display text-base font-bold text-white tracking-tight">
              SOPHISTICATED LEGACY PTY LTD
            </p>
            <p className="text-sm text-[#9AA3B0] mt-2 max-w-md leading-relaxed">
              Independent electronics retailer specializing in precision workstations, flagship
              smartphones, and certified high-bandwidth interconnects.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Store Catalog
            </h3>
            <ul className="space-y-2 text-sm text-[#9AA3B0]">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('All')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Computers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Computers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Phones')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Smartphones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Cables')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cables & Interconnects
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Customer Service
            </h3>
            <ul className="space-y-2 text-sm text-[#9AA3B0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('checkout')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Secure Checkout
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('store', 'support')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Technical Support Form
                </button>
              </li>
              <li>
                <span>24-Month Warranty Desk</span>
              </li>
              <li>
                <span>Insured Express Dispatch</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9AA3B0]">
          <p>© {year} SOPHISTICATED LEGACY PTY LTD. All rights reserved.</p>
          <p>Computers · Smartphones · Certified Cables</p>
        </div>
      </div>
    </footer>
  );
}

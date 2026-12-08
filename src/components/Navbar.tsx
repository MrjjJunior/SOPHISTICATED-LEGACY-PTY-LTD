import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CategoryFilter } from '../types';

interface NavbarProps {
  cartCount: number;
  activeView: 'store' | 'checkout';
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryFilter) => void;
  onOpenCart: () => void;
  onNavigateView: (view: 'store' | 'checkout', anchorId?: string) => void;
}

export function Navbar({
  cartCount,
  activeView,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onNavigateView,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchInput, setMobileSearchInput] = useState(searchQuery);

  const handleLinkClick = (category?: CategoryFilter, anchorId = 'catalog') => {
    setMobileMenuOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    onNavigateView('store', anchorId);
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(mobileSearchInput);
    setMobileMenuOpen(false);
    onNavigateView('store', 'catalog');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E5E9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateView('store', 'top');
          }}
          className="font-display text-sm sm:text-base font-bold tracking-tight text-[#111317] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C81]"
        >
          SOPHISTICATED LEGACY PTY LTD
        </a>

        {/* Zone 2: Concise Single-Line Text Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A505C]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('All', 'catalog')}
            className="hover:text-[#111317] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('Computers', 'catalog')}
            className="hover:text-[#111317] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Computers
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('Phones', 'catalog')}
            className="hover:text-[#111317] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Phones
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('Cables', 'catalog')}
            className="hover:text-[#111317] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cables
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(undefined, 'support')}
            className="hover:text-[#111317] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Support
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (activeView === 'checkout') {
                onNavigateView('store', 'catalog');
              } else {
                onOpenCart();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {activeView === 'checkout' ? 'Storefront' : `Bag (${cartCount})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#111317] hover:bg-[#ECEEF1] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E5E9] bg-white px-4 py-4 space-y-4">
          <form onSubmit={handleMobileSearchSubmit} className="relative">
            <label htmlFor="mobile-nav-search" className="sr-only">
              Search electronics catalog
            </label>
            <Search
              className="w-4 h-4 text-[#5C6370] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="mobile-nav-search"
              type="search"
              value={mobileSearchInput}
              onChange={(e) => {
                setMobileSearchInput(e.target.value);
                onSearchChange(e.target.value);
              }}
              placeholder="Search computers, phones, cables..."
              className="w-full min-h-[44px] pl-10 pr-4 text-sm bg-[#F8F9FA] border border-[#E2E5E9] rounded-md text-[#111317] placeholder:text-[#5C6370] focus:outline-none focus:border-[#0F4C81]"
            />
          </form>

          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#ECEEF1]">
            <button
              type="button"
              onClick={() => handleLinkClick('All', 'catalog')}
              className="min-h-[44px] text-left text-sm font-medium text-[#111317] hover:text-[#0F4C81] py-2 cursor-pointer"
            >
              All Catalog
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('Computers', 'catalog')}
              className="min-h-[44px] text-left text-sm font-medium text-[#111317] hover:text-[#0F4C81] py-2 cursor-pointer"
            >
              Computers & Workstations
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('Phones', 'catalog')}
              className="min-h-[44px] text-left text-sm font-medium text-[#111317] hover:text-[#0F4C81] py-2 cursor-pointer"
            >
              Smartphones
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('Cables', 'catalog')}
              className="min-h-[44px] text-left text-sm font-medium text-[#111317] hover:text-[#0F4C81] py-2 cursor-pointer"
            >
              Cables & Interconnects
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(undefined, 'support')}
              className="min-h-[44px] text-left text-sm font-medium text-[#111317] hover:text-[#0F4C81] py-2 cursor-pointer"
            >
              Customer Support
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

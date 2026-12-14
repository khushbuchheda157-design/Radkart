import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg';

const productLinks = [
  { label: 'All Products', to: '/products' },
  { label: 'MRI Systems', to: '/products?category=mri' },
  { label: 'CT Scan Systems', to: '/products?category=ct' },
  { label: 'X-Ray Systems', to: '/products?category=xray' },
  { label: 'Ultrasound Systems', to: '/products?category=ultrasound' },
];

export default function Navbar() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;
  const [mobileMenuRoute, setMobileMenuRoute] = useState(null);
  const [productsMenuRoute, setProductsMenuRoute] = useState(null);
  const dropdownRef = useRef(null);

  const mobileOpen = mobileMenuRoute === routeKey;
  const productsOpen = productsMenuRoute === routeKey;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProductsMenuRoute(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `px-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-[#0B6E31] text-white shadow-sm'
        : 'text-[#1E3327] hover:text-[#0B6E31] hover:bg-[#EBF6EF]'
    }`;

  const isProductsActive = location.pathname.startsWith('/products');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E3EFE7] shadow-[0_2px_16px_rgba(11,110,49,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="RADKART Medical Imaging Home"
            onClick={() => {
              setMobileMenuRoute(null);
              setProductsMenuRoute(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative z-10 flex items-center shrink-0 cursor-pointer focus:outline-none"
          >
            <img
              src={logo}
              alt="RADKART Medical Imaging"
              className="h-12 sm:h-13 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-4" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            {/* Products Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setProductsMenuRoute(routeKey)}
              onMouseLeave={() => setProductsMenuRoute(null)}
            >
              <div className="flex items-center">
                <Link
                  to="/products"
                  className={`inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isProductsActive
                      ? 'bg-[#0B6E31] text-white shadow-sm'
                      : 'text-[#1E3327] hover:text-[#0B6E31] hover:bg-[#EBF6EF]'
                  }`}
                >
                  Products
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      productsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </Link>
              </div>

              {productsOpen && (
                <div className="absolute left-0 mt-1.5 w-56 rounded-2xl bg-white border border-[#DCECE2] shadow-xl py-2 z-50">
                  {productLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2.5 text-sm font-medium text-[#1E3327] hover:bg-[#EBF6EF] hover:text-[#0B6E31] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact?inquiry=quote"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#0B6E31]/35 bg-[#EBF6EF] px-5 py-2 text-sm font-semibold text-[#085224] hover:bg-[#0B6E31] hover:text-white hover:border-[#0B6E31] transition-all duration-200 shadow-xs"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuRoute((prev) => (prev === routeKey ? null : routeKey))}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-[#1E3327] hover:bg-[#EBF6EF] hover:text-[#0B6E31] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E3EFE7] bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-[#0B6E31] text-white' : 'text-[#1E3327] hover:bg-[#EBF6EF]'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-[#0B6E31] text-white' : 'text-[#1E3327] hover:bg-[#EBF6EF]'
              }`
            }
          >
            About
          </NavLink>
          <div className="space-y-1">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive ? 'bg-[#0B6E31] text-white' : 'text-[#1E3327] hover:bg-[#EBF6EF]'
                }`
              }
            >
              Products
            </NavLink>
            <div className="pl-4 space-y-1">
              {productLinks.slice(1).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-3 py-1.5 rounded-lg text-xs font-medium text-[#466051] hover:bg-[#EBF6EF] hover:text-[#0B6E31]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-[#0B6E31] text-white' : 'text-[#1E3327] hover:bg-[#EBF6EF]'
              }`
            }
          >
            Contact
          </NavLink>
          <div className="pt-2">
            <Link
              to="/contact?inquiry=quote"
              className="flex items-center justify-center gap-2 w-full rounded-full bg-[#0B6E31] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#085224] transition-colors"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

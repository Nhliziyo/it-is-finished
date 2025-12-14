'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Cart from './Cart/cart';

const Navbar: React.FC = () => {

  const [cartOpen, setCartOpen] = useState<boolean>(false);// FOR CART
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  
  // Check if the current route matches the given path
  const isActive = (path: string): boolean => pathname === path;

  // Handle window resize to determine mobile view
  useEffect(() => {
    const handleResize = () => {
      // Close menu if window is resized to desktop view
      if (window.innerWidth > 900) {
        setIsMenuOpen(false);
      }
    };

    // Set initial value
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="bg-dark-light text-dark-dark shadow-lg sticky top-0 z-20">
      <Cart open={cartOpen} setOpen={setCartOpen}/>
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="font-bitcount flex items-center text-2xl font-bold">
                <div className="text-black">[IT IS FNISHED]</div>
              </div>
          </Link>

          {/* Desktop Navigation - shows above 900px */}
          <nav className="hidden lg:flex space-x-8 justify-center">
            <Link 
              href="/shop" 
              className={`py-2 px-1 border-b-2 transition-all ${isActive('/shop') ? 'border-black text-gray-400' : 'border-transparent hover:border-black transition ease-in-out duration-500'}`}
            >
              Shop
            </Link>
            <Link 
              href="/about" 
              className={`py-2 px-1 border-b-2 transition-all ${isActive('/about') ? 'border-black text-gray-400' : 'border-transparent hover:border-black transition ease-in-out duration-500'}`}
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              className={`py-2 px-1 border-b-2 transition-all ${isActive('/contact') ? 'border-black text-gray-400' : 'border-transparent hover:border-black transition ease-in-out duration-500'}`}
            >
              Contact Us
            </Link>
            <Link 
              href="/admin" 
              className={`py-2 px-1 border-b-2 transition-all ${isActive('/admin') ? 'border-black text-gray-400' : 'border-transparent hover:border-black transition ease-in-out duration-500'}`}
            >
              Admin
            </Link>
          </nav>

          {/* Auth Buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <div
              className="font-bitcount px-4 py-2 rounded-md border border-black text-black hover:text-white hover:bg-black transition"
              onClick={() => setCartOpen(true)}
            >
              Cart
            </div>
          </div>

          {/* Mobile Menu Button - shows below 900px */}
          <div className="lg:hidden flex items-center">
            <button 
              className="outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu - shows below 900px when toggled */}
         {isMenuOpen && (
          <div className="font-bitcount lg:hidden mt-2 pb-2">
            <div className="flex flex-col space-y-2">
              <Link 
                href="/shop" 
                className={`px-2 py-2 hover:bg-black hover:text-white rounded transition-colors ${isActive('/catalog') ? 'text-black bg-gray-800' : 'text-black'}`}
              >
                Shop
              </Link>
              <Link 
                href="/about" 
                className={`px-2 py-2 hover:bg-black hover:text-white rounded transition-colors ${isActive('/about') ? 'text-black bg-gray-800' : 'text-black'}`}
              >
                About Us
              </Link>
              <Link 
                href="/contact" 
                className={`px-2 py-2 hover:bg-black hover:text-white rounded transition-colors ${isActive('/contact') ? 'text-black bg-gray-800' : 'text-black'}`}
              >
                Contact Us
              </Link>
              <div className="border-t border-gray-700 pt-2 mt-1">
                <div 
                  className={`font-bitcount block px-2 py-2 hover:bg-black hover:text-white rounded transition-colors ${isActive('/cart') ? 'text-black bg-gray-800' : 'text-black'}`}
                  onClick={() => setCartOpen(true)}
                >
                 Cart
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

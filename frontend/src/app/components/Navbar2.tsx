'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Cart from './Cart/cart';

const Navbar2: React.FC = () => {
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Check if the current route matches the given path
  const isActive = (path: string): boolean => pathname === path;

  // Detect scroll to toggle background
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMenuOpen(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-30 transition-colors duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <Cart open={cartOpen} setOpen={setCartOpen} />
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="font-bitcount flex items-center text-2xl font-bold">
              <div className={`${scrolled ? 'text-black' : 'text-white'}`}>[IT IS FNISHED]</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 justify-center">
            {['/shop', '/about', '/contact', '/admin'].map((path) => (
              <Link
                key={path}
                href={path}
                className={`py-2 px-1 border-b-2 transition-all ${
                  isActive(path)
                    ? 'border-black text-gray-400'
                    : `border-transparent ${
                        scrolled ? 'hover:border-black text-black' : 'hover:border-white text-white'
                      }`
                }`}
              >
                {path.replace('/', '').replace(/^\w/, (c) => c.toUpperCase()) || 'Home'}
              </Link>
            ))}
          </nav>

          {/* Cart Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <div
              className={`font-bitcount px-4 py-2 rounded-md border ${
                scrolled
                  ? 'border-black text-black hover:bg-black hover:text-white'
                  : 'border-white text-white hover:bg-white hover:text-black'
              } transition`}
              onClick={() => setCartOpen(true)}
            >
              Cart
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              className="outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke={scrolled ? 'black' : 'white'}
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="font-bitcount lg:hidden mt-2 pb-2">
            <div className="flex flex-col space-y-2">
              {['/shop', '/about', '/contact', '/admin'].map((path) => (
                <Link
                  key={path}
                  href={path}
                  className={`px-2 py-2 hover:bg-black hover:text-white rounded transition-colors ${
                    isActive(path) ? 'text-black bg-gray-800' : 'text-black'
                  }`}
                >
                  {path.replace('/', '').replace(/^\w/, (c) => c.toUpperCase())}
                </Link>
              ))}
              <div className="border-t border-gray-700 pt-2 mt-1">
                <div
                  className="font-bitcount block px-2 py-2 hover:bg-black hover:text-white rounded transition-colors text-black"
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

export default Navbar2;

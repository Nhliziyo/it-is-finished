"use client";

import { useEffect, useState, useRef } from 'react';
import { Product } from '@/types/Product';
import { Image } from 'react-bootstrap';
import Link from 'next/link';
import { API_BASE_URL } from '@/lib/config';

type ProductCategory = {
  name: string;
  items: Product[];
};

export default function ProductSection() {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCategories, setVisibleCategories] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{[key: string]: HTMLDivElement | null}>({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/products`, { cache: 'no-store' });
        const products: Product[] = await response.json()
        
        // Group products by their type
        const grouped = products.reduce((acc, product) => {
          const existingCategory = acc.find(cat => cat.name === product.type);
          if (existingCategory) {
            existingCategory.items.push(product);
          } else {
            acc.push({ name: product.type, items: [product] });
          }
          return acc;
        }, [] as ProductCategory[]);
        
        setCategories(grouped);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const categoryName = entry.target.getAttribute('data-category');
          if (!categoryName) return;

          setVisibleCategories((prev) => {
            const newSet = new Set(prev);
            if (entry.isIntersecting) {
              newSet.add(categoryName);
            } else {
              newSet.delete(categoryName);
            }
            return newSet;
          });
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [categories]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 bg-gradient-to-br from-gray-50 to-white">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-gray-900"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-b-gray-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {categories.map((category) => (
          <div 
            key={category.name}
            className="mb-20"
            ref={(el) => {
              sectionRefs.current[category.name] = el;
            }}
            data-category={category.name}
          >
            {/* Enhanced Category Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-12 relative">
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 capitalize tracking-tight relative z-10">
                  {category.name.replace('-', ' ')}
                </h2>
                {/* Decorative underline */}
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gray-900 via-gray-600 to-transparent rounded-full"></div>
                {/* Subtle background accent */}
                <div className="absolute -top-2 -left-4 w-2 h-8 bg-gradient-to-b from-gray-900 to-gray-600 rounded-full opacity-20"></div>
              </div>
              
              <button className="mt-4 sm:mt-0 px-6 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-900 rounded-full transition-all duration-300 shadow-sm hover:shadow-md relative overflow-hidden group">
                <span className="relative z-10">View All</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </button>
            </div>
            
            <div className="relative">
              {/* Enhanced scrollable container */}
              <div className="overflow-x-auto pb-6 scrollbar-hide">
                <div className="flex space-x-8 px-2">
                  {category.items.map((product, productIndex) => (
                    <div 
                      key={product.id}
                      className={`flex-shrink-0 w-72 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2 border border-gray-100 ${visibleCategories.has(category.name) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                      style={{
                        transitionDelay: visibleCategories.has(category.name) ? `${productIndex * 50}ms` : '0ms'
                      }}
                    >
                      {/* Enhanced Image Container */}
                      <div className="relative h-80 group overflow-hidden">
                        <Image
                          src={product.imgUrl}
                          alt={product.name}
                          className="object-cover w-full h-full transition-all duration-700 group-hover:scale-110"
                          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                        />
                        
                        {/* Enhanced overlay with gradient */}
                        <Link href={`/product/${product.id}`}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                          <button className="w-full py-3 bg-white text-gray-900 font-semibold rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-gray-50 shadow-lg relative overflow-hidden">
                            <span className="relative z-10">View</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700"></div>
                          </button>
                        </div>
                        </Link>
                        
                        {/* Corner accent */}
                        <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                      </div>
                      
                      {/* Enhanced Product Info */}
                      <div className="p-6 bg-gradient-to-br from-white to-gray-50">
                        <div className="space-y-3">
                          <h3 className="font-bold text-lg text-gray-900 truncate group-hover:text-black transition-colors duration-300">
                            {product.name}
                          </h3>
                          
                          <div className="flex items-center justify-between">
                            <p className="text-gray-600 text-sm font-medium px-3 py-1 bg-gray-100 rounded-full">
                              {product.colourId}
                            </p>
                            <div className="flex items-center space-x-1">
                              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                              <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                            <p className="text-xl font-bold text-gray-900">
                              ${product.price.toFixed(2)}
                            </p>
                            
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Enhanced fade effects */}
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 via-white/80 to-transparent pointer-events-none"></div>
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-50 via-white/60 to-transparent pointer-events-none"></div>
              
              {/* Scroll indicators */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {Array.from({ length: Math.min(category.items.length, 5) }).map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-gray-300 rounded-full opacity-50"></div>
                ))}
              </div>
            </div>
          </div>
        ))}
        
        {/* Enhanced section footer */}
        <div className="text-center pt-12 border-t border-gray-200">
          <div className="inline-flex items-center space-x-4 px-8 py-4 bg-gradient-to-r from-gray-50 to-white rounded-full border border-gray-200 shadow-sm">
            <div className="flex space-x-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
              ))}
            </div>
            <span className="text-sm text-gray-600 font-medium">More collections coming soon</span>
          </div>
        </div>
      </div>
    </section>
  );
}

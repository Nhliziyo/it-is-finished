"use client";
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ShopFilters from '@/app/components/Shop/ShopFilters';
import ShopToolbar from '@/app/components/Shop/ShopToolbar';
import ProductGrid from '@/app/components/Shop/ProductGrid';
import ShopPagination from '@/app/components/Shop/ShopPagination';
import { Product } from '@/types/Product';
import { API_BASE_URL } from '@/lib/config';

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<string>('latest');
  const [showNewOnly, setShowNewOnly] = useState<boolean>(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({});
  const [availableColors, setAvailableColors] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const productsPerPage = 6;

  // Load products from backend API
  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/products`, { cache: 'no-store' })
        if (!res.ok) throw new Error('API error')
        const data: Product[] = await res.json()
        if (mounted) {
          setProducts(data)
        }
      } catch (e) {
        console.error('Failed to load products from API', e)
      }
    }
    load()
    return () => {
      mounted = false
    }
  }, [])

  // Load available colors for filters
  useEffect(() => {
    let mounted = true
    const loadColors = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/colors`, { cache: 'no-store' })
        if (!res.ok) throw new Error('API colors error')
        const colors: Array<{ id: string }> = await res.json()
        if (mounted) setAvailableColors(colors.map(c => c.id))
      } catch (e) {
        console.error('Failed to load colors from API', e)
      }
    }
    loadColors()
    return () => { mounted = false }
  }, [])

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Apply new releases filter
    if (showNewOnly) {
      filtered = filtered.filter(product => {
        const releaseDate = new Date(product["release-date"]);
        const now = new Date();
        const daysDiff = (now.getTime() - releaseDate.getTime()) / (1000 * 3600 * 24);
        return daysDiff <= 30;
      });
    }

    // Apply category filters
    const categoryFilters = Object.keys(activeFilters).filter(key => 
      activeFilters[key] && (key === 'tshirts' || key === 'hoodies')
    );
    
    if (categoryFilters.length > 0) {
      filtered = filtered.filter(product => {
        const isHoodie = product.name.toLowerCase().includes('hoodie');
        const isTshirt = product.name.toLowerCase().includes('t-shirt');
        
        return categoryFilters.some(filter => {
          if (filter === 'hoodies' && isHoodie) return true;
          if (filter === 'tshirts' && isTshirt) return true;
          return false;
        });
      });
    }

    // Apply color filters (based on availableColors from API)
    const colorFilters = Object.keys(activeFilters).filter(key => 
      activeFilters[key] && availableColors.includes(key)
    );
    
    if (colorFilters.length > 0) {
      filtered = filtered.filter(product => {
        const productColor = product.colour.replace(' ', '-');
        return colorFilters.includes(productColor);
      });
    }

    // Apply price range filters
    const priceFilters = Object.keys(activeFilters).filter(key => 
      activeFilters[key] && ['under-30', '30-50', 'over-50'].includes(key)
    );
    
    if (priceFilters.length > 0) {
      filtered = filtered.filter(product => {
        return priceFilters.some(filter => {
          if (filter === 'under-30' && product.price < 30) return true;
          if (filter === '30-50' && product.price >= 30 && product.price <= 50) return true;
          if (filter === 'over-50' && product.price > 50) return true;
          return false;
        });
      });
    }

    // Apply sorting
    switch (sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'latest':
        filtered.sort((a, b) => new Date(b["release-date"]).getTime() - new Date(a["release-date"]).getTime());
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [products, showNewOnly, activeFilters, sortBy, availableColors]);

  const handleFilterChange = (filterId: string, checked: boolean) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterId]: checked
    }));
  };

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  return (
    <Layout>
      <div className="py-4 lg:py-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shop Toolbar */}
        <div className="mb-4">
          <ShopToolbar
            viewType={viewType}
            onViewChange={setViewType}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showNewOnly={showNewOnly}
            onShowNewOnlyToggle={() => setShowNewOnly(!showNewOnly)}
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-4 lg:gap-5">
          {/* Filters Column - disappears on mobile */}
          <div className="hidden md:block w-full md:w-1/4 lg:w-1/5">
            <div className="sticky top-20">
              <ShopFilters
                onFilterChange={handleFilterChange}
                isMobile={false}
                colors={availableColors}
              />
          </div>
        </div>
          
          {/* Products Column */}
          <div className="w-full md:w-3/4 lg:w-4/5">
            <div className="mb-4">
              <ProductGrid
                products={currentProducts}
                viewType={viewType}
              />
            </div>
            
            {/* Pagination - centered and with top margin */}
            {totalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <ShopPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;

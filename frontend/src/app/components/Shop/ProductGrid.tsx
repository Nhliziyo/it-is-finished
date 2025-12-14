import React from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { Product } from '@/types/Product';
import { useShoppingCart } from "@/contexts/ShoppingCartContext";
import { formatCurrency } from "@/utilities/formatCurrency";
import { Image } from 'react-bootstrap';
import { Eye, Plus } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  viewType: 'grid' | 'list';
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, viewType }) => {
  const getProductType = (productName: string): string => {
    return productName.toLowerCase().includes('hoodie') ? 'Hoodie' : 'T-Shirt';
  };

  const { increaseCartQuantity } = useShoppingCart();

  const getColorStyle = (color: string) => ({
    backgroundColor: color,
    borderColor: color.toLowerCase() === 'white' ? '#dee2e6' : 'transparent',
  });
    
  if (viewType === 'list') {
    return (
      <div className="space-y-4">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-2xl border-2 border-gray-100 hover:border-gray-900 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl">
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-1/3">
                <Image
                  src={product.imgUrl}
                  alt={product.name}
                  className="w-full h-64 lg:h-48 object-cover"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col lg:flex-row lg:items-center">
                <div className="flex-1 mb-4 lg:mb-0">
                  <h6 className="text-xl font-bold mb-2 text-gray-900">{product.name}</h6>
                  <p className="text-gray-600 text-sm mb-1 font-medium">{getProductType(product.name)}</p>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">{product.description}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-gray-900">
                      {formatCurrency(product.price)}
                    </span>
                    <div className="flex items-center bg-gray-50 px-3 py-2 rounded-full">
                      <div 
                        className="w-4 h-4 rounded-full border-2 mr-2"
                        style={getColorStyle(product.colour)}
                      />
                      <span className="text-gray-700 text-sm font-medium capitalize">{product.colourId}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 lg:ml-6">
                  <Link href={`/product/${product.id}`}>
                    <button className="bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px]">
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </Link>
                  <button
                    className="bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px]"
                    onClick={() => increaseCartQuantity(product.id)}
                  >
                    <Plus className="w-4 h-4" />
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map(product => (
        <div key={product.id}>
          <ProductCard product={product}/>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;

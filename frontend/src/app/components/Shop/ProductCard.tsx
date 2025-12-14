import React from 'react';
import Link from 'next/link';
import { Product } from '@/types/Product';
import { formatCurrency } from "@/utilities/formatCurrency";
import { Image } from 'react-bootstrap';
import { Eye } from 'lucide-react';
// Using DB-backed data; UI strings are inlined

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isNewRelease = (): boolean => {
    const releaseDate = new Date(product["release-date"]);
    const now = new Date();
    const daysDiff = (now.getTime() - releaseDate.getTime()) / (1000 * 3600 * 24);
    return daysDiff <= 30;
  };

  const getProductType = (): string => {
    return product.type || (product.name.toLowerCase().includes('hoodie') ? 'Hoodie' : 'T-Shirt')
  };
  const getColorStyle = (color: string) => {
    return {
      backgroundColor: color,
      borderColor: color.toLowerCase() === 'white' ? '#dee2e6' : 'transparent'
    };
  };

  return (
    <div className="h-full flex flex-col rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden bg-white border-2 border-gray-100 hover:border-gray-900 group">
      <div className="relative overflow-hidden">
        <Image
          src={product.imgUrl}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {isNewRelease() && (
          <span className="absolute top-3 left-3 bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full">
            New
          </span>
        )}
        
        {/* View Product Button Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <Link href={`/product/${product.id}`}>
            <span className="bg-white text-gray-900 border-2 border-gray-900 px-6 py-3 rounded-xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-900 hover:text-white flex items-center gap-2">
              <Eye className="w-4 h-4" />
              View Details
            </span>
          </Link>
        </div>
      </div>
      
      <div className="flex flex-col p-6 flex-grow">
        <h3 className="text-gray-900 text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-1 font-medium capitalize">{getProductType()}</p>
        <p className="text-gray-500 text-sm mb-4 min-h-[40px] leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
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
        
        <small className="text-gray-400 mb-6">
          Released: {formatDate(product["release-date"])}
        </small>
        
        
      </div>
    </div>
  );
};

export default ProductCard;

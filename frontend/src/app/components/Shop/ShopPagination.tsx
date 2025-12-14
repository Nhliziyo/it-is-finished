import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ShopPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const ShopPagination: React.FC<ShopPaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <div className="flex justify-center mt-12">
      <div className="flex items-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`p-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-1 ${
            currentPage === 1 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        
        {getVisiblePages().map((page, index) => (
          page === '...' ? (
            <span key={index} className="px-4 py-3 text-gray-400">...</span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page as number)}
              className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${
                page === currentPage 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              {page}
            </button>
          )
        ))}
        
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`p-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-1 ${
            currentPage === totalPages 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
          }`}
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ShopPagination;
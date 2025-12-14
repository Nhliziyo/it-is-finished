import React from 'react';
import { Grid, List, Sparkles } from 'lucide-react';
import CustomDropdown from './CustomDropdown';

interface ShopToolbarProps {
  viewType: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
  showNewOnly: boolean;
  onShowNewOnlyToggle: () => void;
}

const ShopToolbar: React.FC<ShopToolbarProps> = ({ 
  viewType, 
  onViewChange, 
  sortBy, 
  onSortChange, 
  showNewOnly, 
  onShowNewOnlyToggle 
}) => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between py-6 border-b-2 border-gray-200 mb-8 gap-4">
      <div className="flex items-center gap-4">
        <button
          onClick={onShowNewOnlyToggle}
          className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 ${
            showNewOnly 
              ? 'bg-gray-900 text-white shadow-lg' 
              : 'bg-white text-gray-900 border-2 border-gray-900 hover:bg-gray-50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          New Releases
        </button>
        
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => onViewChange('list')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 ${
              viewType === 'list' 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            <List className="w-4 h-4" />
            List View
          </button>
          <button
            onClick={() => onViewChange('grid')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 ${
              viewType === 'grid' 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            <Grid className="w-4 h-4" />
            Grid View
          </button>
        </div>
      </div>
      
      <div className="w-full lg:w-64">
        <CustomDropdown
          options={[
            { value: 'latest', label: 'Sort by Latest' },
            { value: 'name', label: 'Sort by Name A-Z' },
            { value: 'price-low', label: 'Price: Low to High' },
            { value: 'price-high', label: 'Price: High to Low' },
          ]}
          value={sortBy}
          onChange={onSortChange}
          placeholder={'Sort By'}
        />
      </div>
    </div>
  );
};

export default ShopToolbar;

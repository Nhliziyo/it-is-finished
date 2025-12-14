import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
type ShopFiltersProps = {
  onFilterChange: (filterId: string, checked: boolean) => void
  isMobile?: boolean
  colors: string[]
}

const ShopFilters: React.FC<ShopFiltersProps> = ({ onFilterChange, isMobile = false, colors }) => {
  const [open, setOpen] = useState(!isMobile);

  const handleFilterChange = (filterId: string, checked: boolean) => {
    onFilterChange(filterId, checked);
  };

  const FilterSection: React.FC<{ title: string; options: Array<{ id: string; label: string; colour?: string }> }> = ({ title, options }) => (
    <div className="mb-6 pb-4 border-b border-gray-200 last:border-b-0">
      <h6 className="font-bold mb-4 text-gray-900 text-lg">{title}</h6>
      <div className="space-y-3">
        {options.map(option => (
          <div key={option.id} className="flex items-center">
            <input
              type="checkbox"
              id={option.id}
              onChange={(e) => handleFilterChange(option.id, e.target.checked)}
              className="h-5 w-5 text-gray-900 focus:ring-gray-900 border-2 border-gray-300 rounded transition-colors duration-200"
            />
            <label htmlFor={option.id} className="ml-3 flex items-center cursor-pointer">
              {option.colour && (
                <div 
                  className="mr-3 rounded-full border-2"
                  style={{ 
                    width: '16px',
                    height: '16px',
                    backgroundColor: option.colour,
                    borderColor: option.colour === '#ffffff' ? '#e5e7eb' : option.colour
                  }}
                />
              )}
              <span className="text-gray-700 font-medium">{option.label}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {isMobile && (
        <div className="block lg:hidden text-center mb-6">
          <button
            onClick={() => setOpen(!open)}
            className="bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
          >
            {open ? <X className="w-4 h-4" /> : <Filter className="w-4 h-4" />}
            {open ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
      )}
      
      <div className={`${isMobile ? 'block lg:hidden' : ''} ${open ? 'block' : 'hidden'}`}>
        <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 overflow-hidden">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-gray-900" />
              <h3 className="text-xl font-bold text-gray-900">Filters</h3>
            </div>
            <FilterSection
              title="Category"
              options={[
                { id: 'tshirts', label: 'T-Shirts' },
                { id: 'hoodies', label: 'Hoodies' },
              ]}
            />
            <FilterSection
              title="Colour"
              options={colors.map(id => ({ id, label: id.replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase()) }))}
            />
            <FilterSection
              title="Price Range"
              options={[
                { id: 'under-30', label: 'Under R30' },
                { id: '30-50', label: 'R30 - R50' },
                { id: 'over-50', label: 'Over R50' },
              ]}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ShopFilters;

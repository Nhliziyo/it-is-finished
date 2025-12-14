import { useShoppingCart } from "@/contexts/ShoppingCartContext"
import storeItems from "../../../../public/data/items.json"
import { formatCurrency } from "@/utilities/formatCurrency"
import Link from "next/link"
import { Image } from 'react-bootstrap';
import { Plus, Minus, Trash2 } from 'lucide-react';

type CartItemProps = {
  id: number
  size?: string
  quantity: number
}

export function CartItem({ id, size, quantity }: CartItemProps) {
  const { removeFromCart, increaseCartQuantity, decreaseCartQuantity } = useShoppingCart()
  const item = storeItems.find(i => i.id === id)
  
  if (item == null) return null

  const totalPrice = item.price * quantity

  return (
    <li className="py-4 border-b border-gray-200 last:border-b-0">
      <div className="flex items-start gap-4">
        {/* Image Column */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg border overflow-hidden bg-gray-50">
          <Image
            src={item.imgUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Column */}
        <div className="flex-grow min-w-0">
          {/* Product Info */}
          <div className="flex justify-between items-start mb-2">
            <div className="min-w-0 flex-grow">
              <h5 className="font-semibold text-gray-900 text-sm sm:text-base mb-1 truncate">
                <Link 
                  href={`/product/${id}`} 
                  className="text-gray-900 hover:text-gray-700 no-underline"
                >
                  {item.name}
                </Link>
              </h5>
              
              {/* Product Details */}
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-gray-500 mb-2">
                {item.colour && (
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full border border-gray-300" 
                          style={{ backgroundColor: item.colour.toLowerCase() }}></span>
                    {item.colourId}
                  </span>
                )}
                {size && (
                  <span className="px-2 py-0.5 bg-gray-100 rounded text-xs font-medium">
                    Size: {size}
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="text-right ml-4">
              <div className="font-semibold text-gray-900 text-sm sm:text-base">
                {formatCurrency(totalPrice)}
              </div>
              {quantity > 1 && (
                <div className="text-xs text-gray-500">
                  {formatCurrency(item.price)} each
                </div>
              )}
            </div>
          </div>

          {/* Quantity Controls and Remove */}
          <div className="flex justify-between items-center">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 mr-2">Qty:</span>
              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                  onClick={() => decreaseCartQuantity(id, size)}
                  className="p-1.5 hover:bg-gray-100 transition-colors rounded-l-md"
                  aria-label="Decrease quantity"
                >
                  <Minus size={12} />
                </button>
                <span className="px-3 py-1.5 text-sm font-medium min-w-[2rem] text-center border-x border-gray-300">
                  {quantity}
                </span>
                <button
                  onClick={() => increaseCartQuantity(id, size)}
                  className="p-1.5 hover:bg-gray-100 transition-colors rounded-r-md"
                  aria-label="Increase quantity"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => removeFromCart(id, size)}
              className="flex items-center gap-1 text-red-500 hover:text-red-600 text-xs sm:text-sm font-medium transition-colors p-1 rounded hover:bg-red-50"
              aria-label="Remove item"
            >
              <Trash2 size={14} />
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}
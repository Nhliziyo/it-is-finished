"use client";
import { createContext, ReactNode, useContext } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"

type ShoppingCartProviderProps = {
  children: ReactNode
}

type CartItem = {
  id: number
  size?: string
  quantity: number
}

type ShoppingCartContext = {
  getItemQuantity: (id: number, size?: string) => number
  increaseCartQuantity: (id: number, size?: string) => void
  decreaseCartQuantity: (id: number, size?: string) => void
  removeFromCart: (id: number, size?: string) => void
  cartQuantity: number
  cartItems: CartItem[]
}

const ShoppingCartContext = createContext({} as ShoppingCartContext)

export function useShoppingCart() {
  return useContext(ShoppingCartContext)
}

export function ShoppingCartProvider({ children }: ShoppingCartProviderProps) {
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>(
    "shopping-cart",
    []
  )

  const cartQuantity = cartItems.reduce(
    (quantity, item) => item.quantity + quantity,
    0
  )

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function getItemKey(id: number, size?: string) {
    return size ? `${id}-${size}` : `${id}`
  }

  function findCartItem(id: number, size?: string) {
    return cartItems.find(item => 
      item.id === id && (size ? item.size === size : !item.size)
    )
  }

  function getItemQuantity(id: number, size?: string) {
    return findCartItem(id, size)?.quantity || 0
  }

  function increaseCartQuantity(id: number, size?: string) {
    setCartItems(currItems => {
      const existingItem = findCartItem(id, size)
      
      if (existingItem == null) {
        return [...currItems, { id, size, quantity: 1 }]
      } else {
        return currItems.map(item => {
          if (item.id === id && (size ? item.size === size : !item.size)) {
            return { ...item, quantity: item.quantity + 1 }
          } else {
            return item
          }
        })
      }
    })
  }

  function decreaseCartQuantity(id: number, size?: string) {
    setCartItems(currItems => {
      const existingItem = findCartItem(id, size)
      
      if (existingItem?.quantity === 1) {
        return currItems.filter(item => 
          !(item.id === id && (size ? item.size === size : !item.size))
        )
      } else {
        return currItems.map(item => {
          if (item.id === id && (size ? item.size === size : !item.size)) {
            return { ...item, quantity: item.quantity - 1 }
          } else {
            return item
          }
        })
      }
    })
  }

  function removeFromCart(id: number, size?: string) {
    setCartItems(currItems => {
      return currItems.filter(item => 
        !(item.id === id && (size ? item.size === size : !item.size))
      )
    })
  }

  return (
    <ShoppingCartContext.Provider
      value={{
        getItemQuantity,
        increaseCartQuantity,
        decreaseCartQuantity,
        removeFromCart,
        cartItems,
        cartQuantity,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  )
}
import { useEffect, useState } from "react"

export function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      // Return the initial value directly if we're not in the browser
      return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue
    }

    try {
      const jsonValue = localStorage.getItem(key)
      if (jsonValue != null) return JSON.parse(jsonValue)
    } catch (error) {
      console.error("Failed to read from localStorage:", error)
    }

    return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue
  })

  useEffect(() => {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error("Failed to write to localStorage:", error)
    }
  }, [key, value])

  return [value, setValue] as [typeof value, typeof setValue]
}
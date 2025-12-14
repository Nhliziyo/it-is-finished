// ProductDetailPage.tsx
"use client"
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/types/Product';
import { useShoppingCart } from "@/contexts/ShoppingCartContext";
import { formatCurrency } from "@/utilities/formatCurrency";
import { Image } from 'react-bootstrap';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
} from 'lucide-react';
import Layout from '@/app/components/Layout';
import { API_BASE_URL } from '@/lib/config';

const ProductDetailPage = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>()
  const [selectedSize, setSelectedSize] = useState('M');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [notFoundFlag, setNotFoundFlag] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setNotFoundFlag(false)
    const load = async () => {
      try {
        const [pRes, allRes] = await Promise.all([
          fetch(`${API_BASE_URL}/products/${id}`, { cache: 'no-store' }),
          fetch(`${API_BASE_URL}/products`, { cache: 'no-store' }),
        ])
        if (pRes.status === 404) {
          setProduct(null)
          setNotFoundFlag(true)
          setLoading(false)
          return
        }
        const p: Product = await pRes.json()
        const all: Product[] = await allRes.json()
        setProduct(p)
        setRelatedProducts(all.filter(ap => String(ap.id) !== String(id)).slice(0, 4))
        setLoading(false)
      } catch (e) {
        console.error('Failed to load product', e)
        setProduct(null)
        setNotFoundFlag(true)
        setLoading(false)
      }
    }
    load()
  }, [id])

  const {
    getItemQuantity,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
    cartQuantity
  } = useShoppingCart();

  // Get quantity for current product and selected size
  const currentQuantity = product ? getItemQuantity(product.id, selectedSize) : 0;
  // Get total quantity across all sizes for this product
  const [totalCartQuantity, setTotalCartQuantity] = useState(0);

  useEffect(() => {
    if (product) setTotalCartQuantity(getItemQuantity(product.id))
  }, [product, getItemQuantity])

  if (loading) {
    return (
      <Layout>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900"></div>
        </div>
      </Layout>
    )
  }

  if (!product && notFoundFlag) {
    return (
      <Layout>
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold mb-2">Product not found</h1>
          <p className="text-gray-600 mb-6">We couldn’t find that item. It may have been removed.</p>
          <button onClick={() => router.push('/shop')} className="px-4 py-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-xl font-semibold">Back to Shop</button>
        </div>
      </Layout>
    )
  }

  if (!product) return null;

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
    return product.type || (product.name.toLowerCase().includes('hoodie') ? 'Hoodie' : 'T-Shirt');
  };

  const getColorStyle = (color: string) => {
    return {
      backgroundColor: color,
      borderColor: color.toLowerCase() === 'white' ? '#dee2e6' : 'transparent'
    };
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    setTotalCartQuantity(totalCartQuantity + 1);
    increaseCartQuantity(product.id, selectedSize);
  };

  const handleIncreaseQuantity = () => {
    setTotalCartQuantity(totalCartQuantity + 1);
    increaseCartQuantity(product.id, selectedSize);
  };

  const handleDecreaseQuantity = () => {
    setTotalCartQuantity(totalCartQuantity - 1);
    decreaseCartQuantity(product.id, selectedSize);
  };

  const handleRemoveFromCart = () => {
    setTotalCartQuantity(totalCartQuantity - currentQuantity);
    removeFromCart(product.id, selectedSize);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  return (
    <Layout>
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <div className="bg-white border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-gray-100">
              <Image
                src={product.imgUrl}
                alt={product.name}
                className="w-full h-96 lg:h-[600px] object-cover"
              />
              {isNewRelease() && (
                <span className="absolute top-4 left-4 bg-gray-900 text-white text-sm font-bold px-4 py-2 rounded-full">
                  New
                </span>
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <p className="text-gray-600 font-medium mb-2">{getProductType()}</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-5">
                <span className="text-3xl font-bold text-gray-900">
                  {formatCurrency(product.price)}
                </span>
                <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
                  <div 
                    className="w-5 h-5 rounded-full border-2 mr-3"
                    style={getColorStyle(product.colour)}
                  />
                  <span className="text-gray-700 font-medium capitalize">{product.colourId}</span>
                </div>
              </div>
              
              {/* Total cart quantity indicator */}
              {totalCartQuantity > 0 && (
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl mb-4">
                  <ShoppingCart className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-700 font-medium">
                    {totalCartQuantity} of this item in cart
                  </span>
                </div>
              )}

              {cartQuantity > 0 && (
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl mb-4">
                  <ShoppingCart className="w-4 h-4 text-green-600" />
                  <span className="text-green-700 font-medium">
                    In total there are {cartQuantity} item{cartQuantity > 1 ? 's' : ''} in cart
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-6">
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                {product.description}
              </p>
              
              <div className="space-y-6">
                {/* Size Selection */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Size
                    {currentQuantity > 0 && (
                      <span className="ml-2 text-sm font-medium text-blue-600">
                        ({currentQuantity} in cart for size {selectedSize})
                      </span>
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map((size) => {
                      const sizeQuantity = getItemQuantity(product.id, size);
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`relative px-4 py-3 border-2 rounded-xl font-semibold transition-all duration-200 ${
                            selectedSize === size
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : 'border-gray-300 bg-white text-gray-700 hover:border-gray-900'
                          }`}
                        >
                          {size}
                          {sizeQuantity > 0 && (
                            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                              {sizeQuantity}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Current Size Quantity Display */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Quantity (Size {selectedSize})
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-gray-100 rounded-xl">
                      <span className="px-6 py-3 font-semibold text-gray-900">
                        {currentQuantity}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cart Management (if current size is in cart) */}
                {currentQuantity > 0 && (
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Size {selectedSize} in Cart
                    </h4>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={handleDecreaseQuantity}
                          className="p-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-lg transition-all duration-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold text-gray-900 min-w-[60px] text-center">
                          {currentQuantity}
                        </span>
                        <button
                          onClick={handleIncreaseQuantity}
                          className="p-2 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-lg transition-all duration-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={handleRemoveFromCart}
                        className="px-4 py-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-lg font-semibold transition-all duration-200"
                      >
                        Remove Size {selectedSize}
                      </button>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-4 pt-4">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {currentQuantity > 0 
                      ? `Add Another (Size ${selectedSize})` 
                      : `Add to Cart (Size ${selectedSize})`
                    }
                  </button>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={`flex-1 border-2 py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                        isWishlisted
                          ? 'border-red-500 bg-red-50 text-red-600'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-900'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                      Wishlist
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex-1 border-2 border-gray-300 bg-white text-gray-700 hover:border-gray-900 py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-5 h-5" />
                      Share
                    </button>
                  </div>
                </div>

                {/* Product Features */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <Truck className="w-6 h-6 text-gray-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Free Delivery</p>
                        <p className="text-sm text-gray-600">To UCT Campus</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <Shield className="w-6 h-6 text-gray-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Quality Assured</p>
                        <p className="text-sm text-gray-600">Premium Materials</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <RotateCcw className="w-6 h-6 text-gray-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Easy Returns</p>
                        <p className="text-sm text-gray-600">30-day Policy</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex justify-between">
                      <span className="font-medium">Release Date:</span>
                      <span>{formatDate(product["release-date"])}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Type:</span>
                      <span>{product.type || 'Standard'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Material:</span>
                      <span>100% Premium Cotton</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Care:</span>
                      <span>Machine Washable</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-gray-200 pt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-gray-900 transition-all duration-300 overflow-hidden group cursor-pointer">
                    <Image
                      src={relatedProduct.imgUrl}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{relatedProduct.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">
                          {formatCurrency(relatedProduct.price)}
                        </span>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full border mr-2"
                            style={getColorStyle(relatedProduct.colour)}
                          />
                          <span className="text-gray-500 text-sm capitalize">{relatedProduct.colourId}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </Layout>
  );
};

export default ProductDetailPage;

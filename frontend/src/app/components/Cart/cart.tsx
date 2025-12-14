// First install EmailJS: npm install @emailjs/browser

"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { CartItem } from "./cartItem";
import { useShoppingCart } from "@/contexts/ShoppingCartContext";
import storeItems from "../../../../public/data/items.json";
import { formatCurrency } from "@/utilities/formatCurrency";
import { useState, useEffect } from "react";
import emailjs from '@emailjs/browser';

interface ChildProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Cart: React.FC<ChildProps> = ({ open, setOpen }) => {
  const { cartItems } = useShoppingCart();
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY');
  }, []);

  // Calculate total
  const total = cartItems ? cartItems.reduce((total, cartItem) => {
    const item = storeItems.find((i) => i.id === cartItem.id);
    return total + (item?.price || 0) * cartItem.quantity;
  }, 0) : 0;

  // Check if WhatsApp is available
  const isWhatsAppAvailable = () => {
    const userAgent = navigator.userAgent || navigator.vendor;
    return /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase()) ||
           'ontouchstart' in window;
  };

  const sendEmailOrder = async () => {
    try {
      // Prepare order items for email
      const orderItems = cartItems?.map(cartItem => {
        const item = storeItems.find(i => i.id === cartItem.id);
        return `${item?.name || 'Unknown Item'} - Qty: ${cartItem.quantity} - size: ${cartItem.size} - ${item?.price?.toFixed(2) || '0.00'}`;
      }).join('\n') || '';

      // Email template parameters
      const templateParams = {
        customer_name: customerName || 'Customer',
        customer_email: customerEmail,
        order_items: orderItems,
        total_amount: total.toFixed(2),
        order_date: new Date().toLocaleDateString(),
        order_time: new Date().toLocaleTimeString(),
      };

      // Send email to business owner only
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
      );

      return { success: true };
    } catch (error) {
      console.error('EmailJS Error:', error);
      throw new Error('Failed to send email');
    }
  };

  const handleCheckout = async (useWhatsApp: boolean = true) => {
    if (!cartItems || cartItems.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (useWhatsApp) {
        // Handle WhatsApp checkout
        const orderItems = cartItems.map(cartItem => {
          const item = storeItems.find(i => i.id === cartItem.id);
          return {
            id: cartItem.id,
            quantity: cartItem.quantity,
            name: item?.name || 'Unknown Item',
            price: item?.price || 0,
            size: item?.price || "none",
          };
        });

        const orderDetails = orderItems.map(item =>
          `${item.name} - Quantity: ${item.quantity} - $${item.price.toFixed(2)}`
        ).join('\n');

        const whatsappMessage = encodeURIComponent(
          `🛍️ NEW ORDER\n\n` +
          `Order Details:\n${orderDetails}\n\n` +
          `Total: $${total.toFixed(2)}\n\n` +
          `Customer: ${customerName || 'Not provided'}\n` +
          `Email: ${customerEmail || 'Not provided'}\n\n` +
          `Please confirm this order and provide payment details.`
        );

        const whatsappURL = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${whatsappMessage}`;
        window.open(whatsappURL, '_blank');
        
        // Close cart and reset form
        setOpen(false);
        setShowEmailInput(false);
        setCustomerEmail('');
        setCustomerName('');
      } else {
        // Handle email checkout with EmailJS
        const result = await sendEmailOrder();
        
        if (result.success) {
          alert('Order sent successfully! Check your email for confirmation.');
          // Close cart and reset form
          setOpen(false);
          setShowEmailInput(false);
          setCustomerEmail('');
          setCustomerName('');
        }
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppCheckout = () => {
    if (isWhatsAppAvailable()) {
      handleCheckout(true);
    } else {
      // Show email input if WhatsApp is not available
      setShowEmailInput(true);
    }
  };

  const handleEmailCheckout = () => {
    if (!customerEmail || !customerEmail.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    handleCheckout(false);
  };

  const showEmailForm = () => {
    setShowEmailInput(true);
  };

  return (
    <div>
      <Dialog open={open} onClose={setOpen} className="relative z-30">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
        />

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
              <DialogPanel
                transition
                className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
              >
                <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl">
                  <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                    <div className="flex items-start justify-between">
                      <DialogTitle className="text-lg font-medium text-gray-900">
                        Shopping cart
                      </DialogTitle>
                      <div className="ml-3 flex h-7 items-center">
                        <button
                          type="button"
                          onClick={() => setOpen(false)}
                          className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                        >
                          <span className="absolute -inset-0.5" />
                          <span className="sr-only">Close panel</span>
                          <XMarkIcon aria-hidden="true" className="size-6" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">
                        <ul
                          role="list"
                          className="-my-6 divide-y divide-gray-200"
                        >
                          {cartItems ? cartItems.map((item) => (
                            <CartItem
                              key={`${item.id}-${item.size ?? "default"}`}  // Unique key
                              id={item.id}
                              size={item.size}
                              quantity={item.quantity}
                            />
                          )) : ""}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <span>Subtotal</span>
                      <span>{formatCurrency(total)}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">
                      Shipping and taxes calculated at checkout.
                    </p>

                    {error && (
                      <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
                        {error}
                      </div>
                    )}

                    {showEmailInput ? (
                      <div className="mt-6 space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Name (optional)
                          </label>
                          <input
                            type="text"
                            id="name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black"
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                        <div className="flex space-x-3">
                          <button
                            onClick={handleEmailCheckout}
                            disabled={loading}
                            className="flex-1 flex items-center justify-center rounded-md border border-transparent bg-black px-6 py-3 text-base font-medium text-white shadow-xs hover:scale-103 transition-all ease-in-out duration-500 disabled:opacity-50"
                          >
                            {loading ? 'Sending...' : 'Send Order via Email'}
                          </button>
                          <button
                            onClick={() => setShowEmailInput(false)}
                            className="px-4 py-3 text-sm text-gray-500 hover:text-gray-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-6 space-y-3">
                        <button
                          onClick={handleWhatsAppCheckout}
                          disabled={loading}
                          className="w-full flex items-center justify-center rounded-md border border-transparent bg-green-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:scale-103 transition-all ease-in-out duration-500 disabled:opacity-50"
                        >
                          {loading ? 'Processing...' : 'Checkout via WhatsApp'}
                        </button>
                        
                        <button
                          onClick={showEmailForm}
                          disabled={loading}
                          className="w-full flex items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-xs hover:scale-103 transition-all ease-in-out duration-500 disabled:opacity-50"
                        >
                          Checkout via Email
                        </button>
                      </div>
                    )}

                    <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                      <p>
                        or{" "}
                        <button
                          type="button"
                          onClick={() => setOpen(false)}
                          className="font-medium text-black hover:scale-102 transition-all ease-in-out duration-500"
                        >
                          Continue Shopping
                          <span aria-hidden="true"> &rarr;</span>
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </DialogPanel>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Cart;
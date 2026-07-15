"use client";

import React, { useState } from "react";
import SectionBanner from "@/components/SectionBanner";
import { useShop } from "@/components/ShopContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CheckoutPage = () => {
  const { cartItems, clearCart } = useShop();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    zipcode: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          customerAddress: formData.address,
          customerZipCode: formData.zipcode,
          totalAmount: subtotal,
          items: cartItems,
          // userId: null, // You can pass the actual user ID here if authenticated
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to place order");
      }

      const order = await response.json();

      // Clear the cart context
      if (clearCart) {
        clearCart();
      }

      alert(`Order placed successfully! Order ID: ${order.id}`);
      router.push("/"); // Redirect to home or a success page
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SectionBanner title="Checkout">
        <h1>Checkout</h1>
      </SectionBanner>
      <div className="max-w-7xl mx-auto p-6 md:p-12 font-sans text-gray-900">
        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8">
              Add some items to your cart before checking out.
            </p>
            <Link href="/products">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-16"
          >
            {/* Left Side: Billing Details */}
            <section className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">Billing details</h2>
                <Link
                  href="/cart"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Back to Cart
                </Link>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email address</label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="+1 234 567 890"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ZIP code</label>
                    <Input
                      type="text"
                      name="zipcode"
                      placeholder="12345"
                      required
                      value={formData.zipcode}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Street address</label>
                  <Input
                    type="text"
                    name="address"
                    placeholder="123 Main St"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            {/* Right Side: Order Summary */}
            <section className="bg-gray-50 p-8 rounded-xl border border-gray-100 h-fit shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-5 mb-6">
                <div className="flex justify-between font-semibold pb-2 border-b">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-gray-600"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">
                        {item.name}
                      </span>
                      <span className="text-xs">Qty: {item.quantity}</span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Noto Sans Bengali', sans-serif",
                      }}
                    >
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans Bengali', sans-serif",
                    }}
                  >
                    ৳{subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans Bengali', sans-serif",
                    }}
                  >
                    ৳{subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-black"></div>
                  <span className="font-semibold">Shipping Charge</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Shipping Charge will be determined based on product size,
                  weight, and delivery location. It will be calculated at
                  delivery time.
                </p>
              </div>

              {/* Payment Method */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-black"></div>
                  <span className="font-semibold">Cash On Delivery</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Your personal data will be used to support your experience
                  throughout this website, to manage access to your account, and
                  for other purposes described in our
                  <span className="font-bold text-black cursor-pointer">
                    {" "}
                    privacy policy
                  </span>
                  .
                </p>
              </div>
              {subtotal < 500 && (
                <p className="text-red-500 text-sm mt-4">
                  Minimum order amount is{" "}
                  <span
                    style={{
                      fontFamily: "'Noto Sans Bengali', sans-serif",
                    }}
                  >
                    ৳500
                  </span>
                  . Please add more items to your cart.
                </p>
              )}

              <Button
                type="submit"
                className="w-full mt-8 py-6 text-lg cursor-pointer"
                size="lg"
                disabled={isSubmitting || subtotal < 500}
              >
                {isSubmitting ? "Processing..." : "Place order"}
              </Button>
            </section>
          </form>
        )}
      </div>
    </>
  );
};

export default CheckoutPage;

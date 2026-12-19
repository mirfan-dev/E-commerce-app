
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import CartItemCard from "./CartItemCard";
import PricingCard from "../../components/user/PricingCard";

import {
  useAppDispatch,
  useAppSelector,
} from "../../../Redux Toolkit/Store";

import { fetchUserCart } from "../../../Redux Toolkit/Customer/CartSlice";
import { applyCoupon } from "../../../Redux Toolkit/Customer/CouponSlice";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { cart, auth, coupone } = useAppSelector((store) => store);

  const [couponCode, setCouponCode] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const jwt = localStorage.getItem("jwt") || "";

  // Fetch user cart
  useEffect(() => {
    if (jwt) {
      dispatch(fetchUserCart(jwt));
    }
  }, [dispatch, auth.jwt]);

  // Handle coupon input
  const handleChange = (e) => {
    setCouponCode(e.target.value);
  };

  // Apply or remove coupon
  const handleApplyCoupon = (apply) => {
    const code =
      apply === "false"
        ? cart.cart?.couponCode || ""
        : couponCode.trim();

    if (!code) return;

    dispatch(
      applyCoupon({
        apply,
        code,
        orderValue: cart.cart?.totalSellingPrice ?? 0,
        jwt,
      })
    );
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Show coupon result
  useEffect(() => {
    if (coupone.couponApplied || coupone.error) {
      setSnackbarOpen(true);
      setCouponCode("");
    }
  }, [coupone.couponApplied, coupone.error]);

  const cartItems = cart.cart?.cartItems || [];

  return (
    <>
      {cartItems.length > 0 ? (
        <div className="min-h-screen pt-10 px-5 sm:px-10 lg:px-20 xl:px-40">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-3">
              {cartItems.map((item) => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>

            {/* Cart Summary */}
            <div className="space-y-3 text-sm">

              {/* Coupon Section */}
              <div className="border rounded-md p-5 space-y-4">
                <div className="flex gap-3 items-center">
                  <span className="text-teal-600 text-lg">🏷️</span>
                  <span className="font-medium">Apply Coupons</span>
                </div>

                {!cart.cart?.couponCode ? (
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={handleChange}
                      placeholder="Enter coupon code"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <button
                      onClick={() => handleApplyCoupon("true")}
                      disabled={!couponCode.trim()}
                      className="px-4 py-2 text-teal-600 font-semibold hover:bg-teal-50 rounded-md disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="flex">
                    <div className="px-4 py-2 border rounded-full flex gap-3 items-center">
                      <span className="text-green-600 font-medium">
                        {cart.cart.couponCode} Applied
                      </span>

                      <button
                        onClick={() => handleApplyCoupon("false")}
                        className="text-red-600 font-bold text-lg hover:text-red-800"
                        aria-label="Remove coupon"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Pricing Section */}
              <section className="border rounded-md">
                <PricingCard />

                <div className="p-5">
                  <button
                    onClick={() => navigate("/checkout/address")}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-md transition"
                  >
                    BUY NOW
                  </button>
                </div>
              </section>

              {/* Wishlist */}
              <button
                onClick={() => navigate("/wishlist")}
                className="w-full border rounded-md px-5 py-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span>Add From Wishlist</span>
                <span className="text-teal-600 text-xl">♥</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Empty Cart
        <div className="min-h-[85vh] flex justify-center items-center flex-col px-5">
          <div className="text-center py-5">
            <h1 className="text-lg font-medium">
              Hey, your cart feels so light!
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              There is nothing in your bag. Let's add some items.
            </p>
          </div>

          <button
            onClick={() => navigate("/wishlist")}
            className="border border-teal-600 text-teal-600 hover:bg-teal-50 px-5 py-3 rounded-md font-medium transition"
          >
            Add Items From Wishlist
          </button>
        </div>
      )}

      {/* Coupon Notification */}
      {snackbarOpen && (
        <div className="fixed top-5 right-5 z-50 w-[90%] max-w-sm">
          <div
            className={`flex justify-between items-center gap-3 px-4 py-3 rounded-md shadow-lg text-white ${
              coupone.error ? "bg-red-600" : "bg-green-600"
            }`}
          >
            <span>
              {coupone.error
                ? coupone.error
                : "Coupon applied successfully"}
            </span>

            <button
              onClick={handleCloseSnackbar}
              className="text-xl font-bold hover:opacity-70"
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;

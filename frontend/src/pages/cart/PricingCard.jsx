
import React from "react";

import {
  sumCartItemMrpPrice,
  sumCartItemSellingPrice,
} from "../../../util/cartCalculator";

import { useAppSelector } from "../../../Redux Toolkit/Store";

const PricingCard = ({ showBuyButton = false, SubmitButton }) => {
  const { cart } = useAppSelector((store) => store);

  const cartItems = cart.cart?.cartItems || [];

  const totalMrp = sumCartItemMrpPrice(cartItems);
  const totalSelling = sumCartItemSellingPrice(cartItems);

  const discount = totalMrp - totalSelling;

  return (
    <div>
      <div className="space-y-4 p-5 text-sm">

        {/* Subtotal */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">
            ₹{cart.cart?.totalMrpPrice ?? totalMrp}
          </span>
        </div>

        {/* Discount */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Discount</span>
          <span className="text-green-600 font-medium">
            - ₹{discount}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Shipping</span>
          <span>₹79</span>
        </div>

        {/* Platform Fee */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Platform Fee</span>
          <span className="text-teal-600 font-medium">Free</span>
        </div>

      </div>

      <div className="border-t" />

      {/* Total */}
      <div className="font-semibold px-5 py-4 flex justify-between items-center">
        <span>Total</span>
        <span className="text-lg">
          ₹{cart.cart?.totalSellingPrice ?? totalSelling}
        </span>
      </div>

      {/* Optional Submit Button */}
      {showBuyButton && SubmitButton && (
        <div className="px-5 pb-5">
          {SubmitButton}
        </div>
      )}
    </div>
  );
};

export default PricingCard;


import React from "react";
import { useAppDispatch } from "../../../Redux Toolkit/Store";
import {
  deleteCartItem,
  updateCartItem,
} from "../../../Redux Toolkit/Customer/CartSlice";

const CartItemCard = ({ item }) => {
  const dispatch = useAppDispatch();

  const jwt = localStorage.getItem("jwt") || "";

  const handleUpdateQuantity = (value) => {
    const newQuantity = item.quantity + value;

    if (newQuantity < 1) return;

    dispatch(
      updateCartItem({
        jwt,
        cartItemId: item.id,
        cartItem: {
          quantity: newQuantity,
        },
      })
    );
  };

  const handleRemoveCartItem = () => {
    dispatch(
      deleteCartItem({
        jwt,
        cartItemId: item.id,
      })
    );
  };

  const product = item.product;
  const image = product?.images?.[0];

  return (
    <div className="border rounded-md relative bg-white overflow-hidden">
      <div className="p-5 flex gap-4">

        {/* Product Image */}
        <div className="shrink-0">
          <img
            className="w-24 h-28 object-cover rounded-md"
            src={image || "/placeholder.png"}
            alt={product?.title || "Product"}
          />
        </div>

        {/* Product Details */}
        <div className="space-y-2 min-w-0">
          <h1 className="font-semibold text-base sm:text-lg">
            {product?.title || "Product"}
          </h1>

          <p className="text-gray-600 text-sm">
            {product?.seller?.businessDetails?.businessName || "Seller"}
          </p>

          <p className="text-gray-400 text-xs">
            <strong>Sold by:</strong>{" "}
            {product?.seller?.businessDetails?.businessName || "Seller"}
          </p>

          <p className="text-xs text-gray-600">
            <strong>7 days replacement</strong> available
          </p>

          <p className="text-sm text-gray-500">
            <strong>Quantity:</strong> {item.quantity}
          </p>
        </div>

      </div>

      <div className="border-t" />

      {/* Quantity and Price */}
      <div className="px-5 py-3 flex justify-between items-center">

        {/* Quantity Controls */}
        <div className="flex items-center gap-3">
          <button
            disabled={item.quantity <= 1}
            onClick={() => handleUpdateQuantity(-1)}
            className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span className="font-semibold min-w-5 text-center">
            {item.quantity}
          </span>

          <button
            onClick={() => handleUpdateQuantity(1)}
            className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-100"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Product Price */}
        <p className="text-gray-800 font-semibold">
          ₹{item.sellingPrice}
        </p>

      </div>

      {/* Remove Item */}
      <button
        onClick={handleRemoveCartItem}
        className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50 transition"
        aria-label="Remove cart item"
      >
        ×
      </button>
    </div>
  );
};

export default CartItemCard;
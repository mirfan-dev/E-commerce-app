
import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { teal } from "@mui/material/colors";
import { useAppDispatch } from "../../../Redux Toolkit/Store";
import { addProductToWishlist } from "../../../Redux Toolkit/Customer/WishlistSlice";

const WishlistProductCard = ({ item }) => {
    const dispatch = useAppDispatch();

    const handleRemoveFromWishlist = () => {
        if (item?.id) {
            dispatch(
                addProductToWishlist({
                    productId: item.id
                })
            );
        }
    };

    return (
        <div className="w-60 relative group">

            {/* Product Image */}
            <div className="w-full overflow-hidden rounded-md">
                <img
                    className="w-full h-64 object-cover object-top"
                    src={item?.images?.[0] || "/placeholder.png"}
                    alt={item?.title || "Product"}
                />
            </div>

            {/* Product Details */}
            <div className="pt-3 space-y-2">

                <p className="text-sm font-medium text-gray-800 line-clamp-2">
                    {item?.title}
                </p>

                <div className="flex items-center gap-2 flex-wrap">

                    <span className="font-semibold text-gray-800">
                        ₹{item?.sellingPrice}
                    </span>

                    <span className="text-sm line-through text-gray-400">
                        ₹{item?.mrpPrice}
                    </span>

                    <span className="text-sm text-[#00927c] font-semibold">
                        {item?.discountPercent}% off
                    </span>

                </div>
            </div>

            {/* Remove From Wishlist Button */}
            <div className="absolute top-2 right-2">

                <button
                    type="button"
                    onClick={handleRemoveFromWishlist}
                    className="bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition"
                    aria-label="Remove from wishlist"
                >
                    <CloseIcon
                        sx={{
                            color: teal[500],
                            fontSize: "2rem"
                        }}
                    />
                </button>

            </div>

        </div>
    );
};

export default WishlistProductCard;

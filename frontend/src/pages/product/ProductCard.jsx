
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    useAppDispatch,
    useAppSelector,
} from "../../../../Redux Toolkit/Store";

import { addProductToWishlist } from "../../../../Redux Toolkit/Customer/WishlistSlice";
import { isWishlisted } from "../../../../util/isWishlisted";
import ChatBot from "../../ChatBot/ChatBot";

const ProductCard = ({ item }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [showChatBot, setShowChatBot] = useState(false);

    const { wishlist } = useAppSelector((store) => store);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const images = item?.images || [];

    // Image Slider
    useEffect(() => {
        if (!isHovered || images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 2000);

        return () => clearInterval(interval);
    }, [isHovered, images.length]);

    // Add to Wishlist
    const handleAddWishlist = (e) => {
        e.stopPropagation();

        if (item?.id) {
            dispatch(
                addProductToWishlist({
                    productId: item.id,
                })
            );
        }
    };

    // Open Chatbot
    const handleShowChatBot = (e) => {
        e.stopPropagation();
        setShowChatBot(true);
    };

    // Close Chatbot
    const handleCloseChatBot = () => {
        setShowChatBot(false);
    };

    // Navigate to Product Details
    const handleProductClick = () => {
        navigate(
            `/product-details/${item.category?.categoryId}/${item.title}/${item.id}`
        );
    };

    return (
        <>
            <div
                onClick={handleProductClick}
                className="group w-full max-w-[250px] cursor-pointer"
            >
                {/* Product Image */}
                <div
                    className="relative w-full h-[350px] overflow-hidden rounded-md"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {images.length > 0 ? (
                        images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`${item.title}-${index + 1}`}
                                className="absolute top-0 left-0 w-full h-full object-cover object-top transition-transform duration-500 ease-in-out"
                                style={{
                                    transform: `translateX(${(index - currentImage) * 100}%)`,
                                }}
                            />
                        ))
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                            No Image Available
                        </div>
                    )}

                    {/* Image Indicators and Buttons */}
                    {isHovered && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">

                            {/* Slider Indicators */}
                            {images.length > 1 && (
                                <div className="flex gap-2">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setCurrentImage(index);
                                            }}
                                            className={`w-2.5 h-2.5 rounded-full transition ${
                                                index === currentImage
                                                    ? "bg-white"
                                                    : "bg-white/50"
                                            }`}
                                            aria-label={`Show image ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-3">

                                {/* Wishlist Button */}
                                <button
                                    type="button"
                                    onClick={handleAddWishlist}
                                    className="w-10 h-10 rounded-md bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition"
                                    aria-label="Add to wishlist"
                                >
                                    {isWishlisted(wishlist?.wishlist, item) ? (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="#14b8a6"
                                            className="w-6 h-6"
                                        >
                                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                        </svg>
                                    ) : (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="w-6 h-6 text-gray-500"
                                        >
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                    )}
                                </button>

                                {/* Chatbot Button */}
                                <button
                                    type="button"
                                    onClick={handleShowChatBot}
                                    className="w-10 h-10 rounded-md bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition"
                                    aria-label="Open product chatbot"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="w-6 h-6 text-teal-600"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M8 10h8M8 14h4m8-2a8 8 0 0 1-8 8 8.5 8.5 0 0 1-4-.99L3 20l.99-4A8 8 0 1 1 20 12Z"
                                        />
                                    </svg>
                                </button>

                            </div>
                        </div>
                    )}
                </div>

                {/* Product Details */}
                <div className="p-3 space-y-2 rounded-md transition-all duration-300 group-hover:translate-y-1 group-hover:shadow-md">

                    <div className="space-y-1">
                        <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
                            {item.seller?.businessDetails?.businessName}
                        </h2>

                        <p className="text-sm text-gray-600 line-clamp-2">
                            {item.title}
                        </p>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 flex-wrap">

                        <span className="font-semibold text-gray-800">
                            ₹{item.sellingPrice}
                        </span>

                        <span className="text-sm text-gray-400 line-through">
                            ₹{item.mrpPrice}
                        </span>

                        <span className="text-sm text-teal-600 font-semibold">
                            {item.discountPercent}% off
                        </span>

                    </div>
                </div>
            </div>

            {/* Chatbot Modal */}
            {showChatBot && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
                    onClick={handleCloseChatBot}
                >
                    <div
                        className="relative w-full max-w-2xl rounded-lg bg-white shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ChatBot
                            handleClose={handleCloseChatBot}
                            productId={item.id}
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductCard;

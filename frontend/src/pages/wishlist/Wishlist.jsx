
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Product } from "../../../../types/productTypes";

import {
    useAppDispatch,
    useAppSelector,
} from "../../../../Redux Toolkit/Store";

import {
    addProductToWishlist,
} from "../../../../Redux Toolkit/Customer/WishlistSlice";

import { isWishlisted } from "../../../../util/isWishlisted";

import ChatBot from "../../ChatBot/ChatBot";

import "./ProductCard.css";

interface ProductCardProps {
    item: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ item }) => {

    const [currentImage, setCurrentImage] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [showChatBot, setShowChatBot] = useState(false);

    const { wishlist } = useAppSelector((store) => store);

    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const images = item.images || [];

    // Image slider
    useEffect(() => {

        if (!isHovered || images.length <= 1) {
            return;
        }

        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 2000);

        return () => clearInterval(interval);

    }, [isHovered, images.length]);

    // Add to wishlist
    const handleAddWishlist = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {

        event.stopPropagation();

        if (item.id) {
            dispatch(
                addProductToWishlist({
                    productId: item.id,
                })
            );
        }
    };

    // Open chatbot
    const handleShowChatBot = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {

        event.stopPropagation();
        setShowChatBot(true);
    };

    // Close chatbot
    const handleCloseChatBot = () => {
        setShowChatBot(false);
    };

    // Open product details
    const handleProductClick = () => {

        navigate(
            `/product-details/${item.category?.categoryId}/${encodeURIComponent(item.title)}/${item.id}`
        );
    };

    const favorite = wishlist.wishlist
        ? isWishlisted(wishlist.wishlist, item)
        : false;

    return (
        <>
            <div className="product-card-wrapper">

                <div
                    className="product-card"
                    onClick={handleProductClick}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >

                    {/* Product Images */}
                    <div className="product-image-container">

                        {images.length > 0 ? (

                            images.map((image, index) => (

                                <img
                                    key={index}
                                    className="product-card-image"
                                    src={image}
                                    alt={`${item.title} ${index + 1}`}
                                    style={{
                                        transform: `translateX(${(index - currentImage) * 100}%)`,
                                    }}
                                />

                            ))

                        ) : (

                            <div className="no-product-image">
                                No Image Available
                            </div>

                        )}

                        {/* Image indicators */}
                        {images.length > 1 && isHovered && (

                            <div className="product-image-indicators">

                                {images.map((_, index) => (

                                    <button
                                        key={index}
                                        type="button"
                                        aria-label={`Show image ${index + 1}`}
                                        className={
                                            currentImage === index
                                                ? "image-indicator active"
                                                : "image-indicator"
                                        }
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            setCurrentImage(index);
                                        }}
                                    />

                                ))}

                            </div>

                        )}

                        {/* Product actions */}
                        {isHovered && (

                            <div className="product-actions">

                                <button
                                    type="button"
                                    className="wishlist-button"
                                    onClick={handleAddWishlist}
                                    aria-label="Add to wishlist"
                                >
                                    {favorite ? "♥" : "♡"}
                                </button>

                                <button
                                    type="button"
                                    className="chatbot-button"
                                    onClick={handleShowChatBot}
                                    aria-label="Ask about product"
                                >
                                    💬
                                </button>

                            </div>

                        )}

                    </div>

                    {/* Product Details */}
                    <div className="product-details">

                        <h2 className="product-seller">
                            {item.seller?.businessDetails?.businessName}
                        </h2>

                        <p className="product-title">
                            {item.title}
                        </p>

                        <div className="product-price">

                            <span className="selling-price">
                                ₹{item.sellingPrice}
                            </span>

                            <span className="mrp-price">
                                ₹{item.mrpPrice}
                            </span>

                            <span className="discount-price">
                                {item.discountPercent}% off
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* Chatbot Modal */}
            {showChatBot && (

                <div
                    className="chatbot-overlay"
                    onClick={handleCloseChatBot}
                >

                    <div
                        className="chatbot-modal"
                        onClick={(event) => event.stopPropagation()}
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

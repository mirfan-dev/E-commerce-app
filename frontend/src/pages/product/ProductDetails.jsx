
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import SmilarProduct from "../SimilarProduct/SmilarProduct";
import ZoomableImage from "./ZoomableImage";

import { useAppDispatch, useAppSelector } from "../../../../Redux Toolkit/Store";

import {
    fetchProductById,
    getAllProducts,
} from "../../../../Redux Toolkit/Customer/ProductSlice";

import { addItemToCart } from "../../../../Redux Toolkit/Customer/CartSlice";

import ProductReviewCard from "../../Review/ProductReviewCard";
import RatingCard from "../../Review/RatingCard";

import { fetchReviewsByProductId } from "../../../../Redux Toolkit/Customer/ReviewSlice";

import {
    ShieldCheck,
    Award,
    Truck,
    Wallet,
    Minus,
    Plus,
    ShoppingCart,
    Heart,
    Star,
    X,
} from "lucide-react";

const ProductDetails = () => {
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { productId, categoryId } = useParams();

    const { products, review } = useAppSelector((store) => store);

    const product = products?.product;
    const reviews = review?.reviews || [];
    const images = product?.images || [];

    // Fetch Product, Reviews and Similar Products
    useEffect(() => {
        if (!productId) return;

        const id = Number(productId);

        if (!Number.isFinite(id)) return;

        dispatch(fetchProductById(id));

        dispatch(
            fetchReviewsByProductId({
                productId: id,
            })
        );

        if (categoryId) {
            dispatch(
                getAllProducts({
                    category: categoryId,
                })
            );
        }

        setSelectedImage(0);
        setQuantity(1);

    }, [dispatch, productId, categoryId]);

    // Add Product to Cart
    const handleAddCart = () => {
        if (!productId) return;

        dispatch(
            addItemToCart({
                jwt: localStorage.getItem("jwt"),
                request: {
                    productId: Number(productId),
                    size: "FREE",
                    quantity,
                },
            })
        );
    };

    // Increase Quantity
    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    // Decrease Quantity
    const decreaseQuantity = () => {
        setQuantity((prev) => Math.max(1, prev - 1));
    };

    return (
        <div className="px-4 sm:px-8 lg:px-20 pt-8 pb-10">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* LEFT SECTION - PRODUCT IMAGES */}
                <section className="flex flex-col sm:flex-row gap-4">

                    {/* Thumbnail Images */}
                    <div className="flex flex-row sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">

                        {images.map((image, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setSelectedImage(index)}
                                className={`shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-md overflow-hidden border-2 transition ${
                                    selectedImage === index
                                        ? "border-teal-600"
                                        : "border-gray-200 hover:border-teal-400"
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`${product?.title || "Product"} ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}

                    </div>

                    {/* Main Image */}
                    <div className="flex-1 min-w-0">

                        {images.length > 0 ? (
                            <img
                                onClick={() => setOpen(true)}
                                src={images[selectedImage] || images[0]}
                                alt={product?.title || "Product"}
                                className="w-full h-[400px] sm:h-[500px] object-cover object-top rounded-lg cursor-zoom-in"
                            />
                        ) : (
                            <div className="w-full h-[400px] flex items-center justify-center bg-gray-100 rounded-lg text-gray-400">
                                No Image Available
                            </div>
                        )}

                    </div>

                </section>

                {/* RIGHT SECTION - PRODUCT DETAILS */}
                <section className="space-y-5">

                    {/* Seller and Product Name */}
                    <div>
                        <h1 className="font-bold text-xl text-teal-950">
                            {product?.seller?.businessDetails?.businessName}
                        </h1>

                        <p className="text-gray-500 font-medium mt-1">
                            {product?.title}
                        </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-3 border border-gray-200 rounded-md w-fit px-3 py-2">

                        <div className="flex items-center gap-1">
                            <span className="font-semibold">4</span>

                            <Star
                                size={17}
                                className="fill-teal-600 text-teal-600"
                            />
                        </div>

                        <div className="h-5 w-px bg-gray-300" />

                        <span className="text-sm text-gray-600">
                            {reviews.length} Ratings
                        </span>

                    </div>

                    {/* Price */}
                    <div className="space-y-2">

                        <div className="flex items-center gap-3 flex-wrap text-lg">

                            <span className="font-bold text-gray-800">
                                ₹{product?.sellingPrice}
                            </span>

                            <span className="text-sm text-gray-400 line-through">
                                ₹{product?.mrpPrice}
                            </span>

                            <span className="text-sm text-teal-600 font-semibold">
                                {product?.discountPercent}% off
                            </span>

                        </div>

                        <p className="text-sm text-gray-500">
                            Inclusive of all taxes. Free Shipping above ₹1500.
                        </p>

                    </div>

                    {/* Product Benefits */}
                    <div className="space-y-4 pt-3">

                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-teal-500" size={22} />
                            <p className="text-sm text-gray-700">
                                Authentic & Quality Assured
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Award className="text-teal-500" size={22} />
                            <p className="text-sm text-gray-700">
                                100% money back guarantee
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Truck className="text-teal-500" size={22} />
                            <p className="text-sm text-gray-700">
                                Free Shipping & Returns
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Wallet className="text-teal-500" size={22} />
                            <p className="text-sm text-gray-700">
                                Pay on delivery might be available
                            </p>
                        </div>

                    </div>

                    {/* Quantity */}
                    <div className="pt-4 space-y-3">

                        <h2 className="font-semibold text-gray-800">
                            QUANTITY:
                        </h2>

                        <div className="flex items-center gap-4">

                            <button
                                type="button"
                                disabled={quantity <= 1}
                                onClick={decreaseQuantity}
                                className="w-10 h-10 border border-teal-600 rounded-md flex items-center justify-center text-teal-700 hover:bg-teal-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <Minus size={18} />
                            </button>

                            <span className="text-lg font-semibold min-w-6 text-center">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                onClick={increaseQuantity}
                                className="w-10 h-10 border border-teal-600 rounded-md flex items-center justify-center text-teal-700 hover:bg-teal-50"
                            >
                                <Plus size={18} />
                            </button>

                        </div>

                    </div>

                    {/* Add to Cart and Wishlist */}
                    <div className="pt-5 flex flex-col sm:flex-row items-center gap-4">

                        <button
                            type="button"
                            onClick={handleAddCart}
                            className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white py-3 px-5 rounded-md font-semibold hover:bg-teal-700 transition duration-200"
                        >
                            <ShoppingCart size={20} />
                            Add To Bag
                        </button>

                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-2 border border-teal-600 text-teal-700 py-3 px-5 rounded-md font-semibold hover:bg-teal-50 transition duration-200"
                        >
                            <Heart size={20} />
                            Wishlist
                        </button>

                    </div>

                    {/* Product Description */}
                    <div className="pt-4">

                        <h2 className="font-semibold text-gray-800 mb-2">
                            Product Description
                        </h2>

                        <p className="text-sm text-gray-600 leading-6 whitespace-pre-line">
                            {product?.description}
                        </p>

                    </div>

                    {/* Reviews */}
                    <div className="w-full pt-8">

                        <h2 className="font-semibold text-xl pb-4">
                            Reviews & Ratings
                        </h2>

                        <RatingCard totalReview={reviews.length} />

                        <div className="mt-8 space-y-5">

                            {reviews.length > 0 ? (
                                reviews.slice(0, 3).map((item) => (
                                    <div
                                        key={item.id}
                                        className="space-y-5"
                                    >
                                        <ProductReviewCard item={item} />

                                        <div className="border-b border-gray-200" />
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 text-sm">
                                    No reviews available yet.
                                </p>
                            )}

                            {reviews.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(`/reviews/${productId}`)
                                    }
                                    className="text-teal-600 font-semibold hover:underline"
                                >
                                    View All {reviews.length} Reviews
                                </button>
                            )}

                        </div>

                    </div>

                </section>

            </div>

            {/* Similar Products */}
            <section className="mt-16">

                <h2 className="text-xl font-bold text-gray-800">
                    Similar Products
                </h2>

                <div className="pt-5">
                    <SmilarProduct />
                </div>

            </section>

            {/* Image Zoom Modal */}
            {open && (
                <div
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                    onClick={handleClose}
                >

                    <button
                        type="button"
                        onClick={handleClose}
                        className="absolute top-5 right-5 text-white hover:text-teal-400"
                        aria-label="Close image"
                    >
                        <X size={30} />
                    </button>

                    <div
                        className="max-w-full max-h-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ZoomableImage
                            src={images[selectedImage]}
                            alt={product?.title || "Product"}
                        />
                    </div>

                </div>
            )}

        </div>
    );
};

export default ProductDetails;

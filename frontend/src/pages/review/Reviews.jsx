
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { useParams } from "react-router-dom";

import { fetchProductById } from "../../../Redux Toolkit/Customer/ProductSlice";
import { fetchReviewsByProductId } from "../../../Redux Toolkit/Customer/ReviewSlice";

import ProductReviewCard from "./ProductReviewCard";
import RatingCard from "./RatingCard";

const Reviews = () => {
    const dispatch = useAppDispatch();

    const { products, review } = useAppSelector((store) => store);

    const { productId } = useParams();

    const product = products?.product;
    const reviews = review?.reviews || [];

    useEffect(() => {
        if (productId) {
            const id = Number(productId);

            if (!Number.isNaN(id)) {
                dispatch(fetchProductById(id));
                dispatch(fetchReviewsByProductId({ productId: id }));
            }
        }
    }, [dispatch, productId]);

    return (
        <div className="min-h-screen p-5 lg:p-20">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">

                {/* Product Details */}
                <section className="w-full md:w-1/2 lg:w-[30%] space-y-4">

                    <img
                        className="w-full max-h-[400px] object-contain rounded-lg"
                        src={product?.images?.[0] || "/placeholder.png"}
                        alt={product?.title || "Product"}
                    />

                    <div className="space-y-2">

                        <p className="font-bold text-xl text-gray-800">
                            {product?.seller?.businessDetails?.businessName}
                        </p>

                        <p className="text-lg text-gray-600">
                            {product?.title}
                        </p>

                    </div>

                    {/* Price */}
                    <div className="flex flex-wrap items-center gap-3 mt-5 text-lg">

                        <span className="font-semibold text-gray-800">
                            ₹{product?.sellingPrice}
                        </span>

                        <span className="line-through text-gray-400">
                            ₹{product?.mrpPrice}
                        </span>

                        <span className="text-[#00927c] font-semibold">
                            {product?.discountPercent}% off
                        </span>

                    </div>

                </section>

                {/* Reviews and Ratings */}
                <section className="w-full md:w-1/2 lg:w-[70%]">

                    <h1 className="font-semibold text-xl pb-5 text-gray-800">
                        Reviews & Ratings
                    </h1>

                    {/* Rating Summary */}
                    <RatingCard />

                    {/* Product Reviews */}
                    <div className="mt-10 space-y-5">

                        {reviews.length > 0 ? (

                            reviews.map((item, index) => (

                                <div
                                    key={item.id || item.reviewId || index}
                                    className="space-y-5"
                                >

                                    <ProductReviewCard item={item} />

                                    {index !== reviews.length - 1 && (
                                        <div className="border-b border-gray-200" />
                                    )}

                                </div>

                            ))

                        ) : (

                            <div className="text-center py-10">
                                <p className="text-gray-500 text-lg">
                                    No reviews available for this product.
                                </p>
                            </div>

                        )}

                    </div>

                </section>

            </div>
        </div>
    );
};

export default Reviews;

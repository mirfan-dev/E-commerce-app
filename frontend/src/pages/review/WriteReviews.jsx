
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { useParams } from "react-router-dom";

import { fetchProductById } from "../../../Redux Toolkit/Customer/ProductSlice";
import ReviewForm from "./ReviewForm";

const WriteReviews = () => {
    const dispatch = useAppDispatch();

    const { products } = useAppSelector((store) => store);

    const { productId } = useParams();

    const product = products?.product;

    useEffect(() => {
        if (productId) {
            const id = Number(productId);

            if (!Number.isNaN(id)) {
                dispatch(fetchProductById(id));
            }
        }
    }, [dispatch, productId]);

    return (
        <div className="min-h-screen p-5 lg:p-20">

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">

                {/* Product Details */}
                <div className="w-full md:w-1/2 lg:w-[30%] space-y-4">

                    {/* Product Image */}
                    <div className="w-full bg-white rounded-lg overflow-hidden">
                        <img
                            className="w-full max-h-[400px] object-contain"
                            src={product?.images?.[0] || "/placeholder.png"}
                            alt={product?.title || "Product"}
                        />
                    </div>

                    {/* Product Information */}
                    <div className="space-y-2">

                        <p className="font-bold text-xl text-gray-800">
                            {product?.seller?.businessDetails?.businessName}
                        </p>

                        <p className="text-lg text-gray-600">
                            {product?.title}
                        </p>

                    </div>

                    {/* Product Price */}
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

                </div>

                {/* Write Review Section */}
                <section className="w-full md:w-1/2 lg:w-[70%]">

                    <h1 className="font-semibold text-2xl pb-5 text-gray-700">
                        Write Your Review & Give Ratings
                    </h1>

                    <div className="bg-white rounded-xl">
                        <ReviewForm />
                    </div>

                </section>

            </div>

        </div>
    );
};

export default WriteReviews;

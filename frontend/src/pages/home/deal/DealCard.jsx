
import React from "react";
import { useNavigate } from "react-router-dom";

const DealCard = ({ deal }) => {
    const navigate = useNavigate();

    const category = deal?.category;

    const handleClick = () => {
        if (category?.categoryId) {
            navigate(`/products/${category.categoryId}`);
        }
    };

    return (
        <div
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClick();
                }
            }}
            className="w-full cursor-pointer group overflow-hidden rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >

            {/* Category Image */}
            <div className="overflow-hidden">
                <img
                    className="border-x-[7px] border-t-[7px] border-pink-600 w-full h-48 sm:h-52 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    src={category?.image || "/placeholder.png"}
                    alt={category?.categoryId?.replaceAll("_", " ") || "Deal category"}
                />
            </div>

            {/* Deal Information */}
            <div className="border-4 border-black bg-black text-white p-3 text-center space-y-1">

                <p className="text-lg font-semibold capitalize">
                    {category?.categoryId?.replaceAll("_", " ")}
                </p>

                <p className="text-2xl font-bold text-pink-400">
                    {deal?.discount}% OFF
                </p>

                <p className="text-lg font-medium capitalize">
                    Shop Now
                </p>

            </div>

        </div>
    );
};

export default DealCard;

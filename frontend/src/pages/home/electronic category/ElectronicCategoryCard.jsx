
import React from "react";
import { useNavigate } from "react-router-dom";

const ElectronicCategoryCard = ({ item }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (item?.categoryId) {
            navigate(`/products/${item.categoryId}`);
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
            className="flex w-24 sm:w-28 flex-col items-center gap-3 cursor-pointer group"
        >

            {/* Category Image */}
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gray-50 border border-gray-200 p-3 transition-all duration-300 group-hover:shadow-md group-hover:border-pink-500">

                <img
                    className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-110"
                    src={item?.image || "/placeholder.png"}
                    alt={item?.name || "Category"}
                />

            </div>

            {/* Category Name */}
            <h2 className="font-semibold text-sm text-gray-800 text-center capitalize group-hover:text-pink-600 transition-colors duration-200">
                {item?.name}
            </h2>

        </div>
    );
};

export default ElectronicCategoryCard;


import React from "react";
import { useNavigate } from "react-router-dom";

const HomeCategoryCard = ({ item }) => {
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
            className="flex gap-3 flex-col justify-center items-center group cursor-pointer"
        >

            {/* Category Image */}
            <div className="w-[150px] lg:w-[249px] h-[150px] lg:h-[249px] rounded-full p-[9px] bg-gradient-to-br from-pink-500 via-gray-500 to-pink-500 transition-transform duration-500 group-hover:scale-105">

                <div className="w-full h-full rounded-full overflow-hidden bg-teal-400">

                    <img
                        className="group-hover:scale-95 transition-transform duration-700 object-cover object-top h-full w-full rounded-full"
                        src={item?.image || "/placeholder.png"}
                        alt={item?.name || "Category"}
                    />

                </div>

            </div>

            {/* Category Name */}
            <h2 className="font-medium text-gray-800 text-center text-base capitalize group-hover:text-pink-600 transition-colors duration-300">
                {item?.name}
            </h2>

        </div>
    );
};

export default HomeCategoryCard;

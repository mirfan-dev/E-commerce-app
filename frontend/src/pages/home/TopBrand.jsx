
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../../../Redux Toolkit/Store";

const TopBrand = () => {
    const { homePage } = useAppSelector((store) => store);
    const navigate = useNavigate();

    const gridItems = homePage?.homePageData?.grid || [];

    const handleClick = (categoryId) => {
        if (categoryId) {
            navigate(`/products/${categoryId}`);
        }
    };

    const gridStyles = [
        "col-span-6 row-span-2 lg:col-span-3 lg:row-span-12",
        "col-span-6 row-span-2 lg:col-span-2 lg:row-span-6",
        "col-span-6 row-span-2 lg:col-span-4 lg:row-span-6",
        "col-span-6 row-span-2 lg:col-span-3 lg:row-span-12",
        "col-span-6 row-span-2 lg:col-span-4 lg:row-span-6",
        "col-span-6 row-span-2 lg:col-span-2 lg:row-span-6",
    ];

    return (
        <div className="px-4 lg:px-20 py-8">

            {gridItems.length > 0 ? (

                <div className="grid grid-cols-12 grid-rows-6 lg:grid-rows-12 gap-3 lg:gap-4 lg:h-[600px]">

                    {gridItems.slice(0, 6).map((item, index) => (

                        <div
                            key={item.categoryId || index}
                            onClick={() => handleClick(item.categoryId)}
                            className={`${gridStyles[index]} cursor-pointer overflow-hidden rounded-md group`}
                        >

                            <img
                                src={item.image || "/placeholder.png"}
                                alt={item.name || "Category"}
                                className="w-full h-full object-cover object-top border-4 lg:border-[9px] border-fuchsia-800 rounded-md transition-transform duration-500 group-hover:scale-105"
                            />

                        </div>

                    ))}

                </div>

            ) : (

                <div className="text-center py-10">
                    <p className="text-gray-500 text-lg">
                        No categories available.
                    </p>
                </div>

            )}

        </div>
    );
};

export default TopBrand;

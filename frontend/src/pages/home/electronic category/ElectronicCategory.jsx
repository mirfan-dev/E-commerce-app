
import React from "react";
import ElectronicCategoryCard from "./ElectronicCategoryCard";
import { useAppSelector } from "../../../../Redux Toolkit/Store";

const ElectronicCategory = () => {
    const { homePage } = useAppSelector((store) => store);

    const electronics =
        homePage?.homePageData?.electricCategories || [];

    return (
        <div className="flex flex-wrap justify-center sm:justify-between gap-4 py-5 px-4 lg:px-20 border-b border-gray-200">

            {electronics.length > 0 ? (

                electronics.map((item, index) => (
                    <div
                        key={item.categoryId || index}
                        className="w-[28%] sm:w-[18%] lg:w-auto flex justify-center"
                    >
                        <ElectronicCategoryCard item={item} />
                    </div>
                ))

            ) : (

                <div className="w-full text-center py-8">
                    <p className="text-gray-500">
                        No electronic categories available.
                    </p>
                </div>

            )}

        </div>
    );
};

export default ElectronicCategory;

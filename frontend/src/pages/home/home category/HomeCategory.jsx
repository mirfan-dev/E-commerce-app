
import React from "react";
import HomeCategoryCard from "./HomeCategoryCard";
import { useAppSelector } from "../../../../Redux Toolkit/Store";

const HomeCategory = () => {
    const { homePage } = useAppSelector((store) => store);

    const categories =
        homePage?.homePageData?.shopByCategories || [];

    return (
        <div className="w-full py-8 px-4 lg:px-20">

            <div className="flex justify-center gap-5 sm:gap-7 flex-wrap">

                {categories.length > 0 ? (

                    categories.map((item, index) => (
                        <div
                            key={item.categoryId || index}
                            className="w-full sm:w-[45%] md:w-[30%] lg:w-[22%]"
                        >
                            <HomeCategoryCard item={item} />
                        </div>
                    ))

                ) : (

                    <div className="w-full text-center py-10">
                        <p className="text-gray-500 text-lg">
                            No categories available.
                        </p>
                    </div>

                )}

            </div>

        </div>
    );
};

export default HomeCategory;

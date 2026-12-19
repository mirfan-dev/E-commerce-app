
import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import DealCard from "./DealCard";
import { useAppSelector } from "../../../../Redux Toolkit/Store";

const DealSlider = () => {
    const { homePage } = useAppSelector((store) => store);

    const deals = homePage?.homePageData?.deals || [];

    const settings = {
        dots: true,
        infinite: deals.length > 6,
        slidesToShow: Math.min(deals.length, 6),
        slidesToScroll: 1,
        autoplay: deals.length > 1,
        speed: 1000,
        autoplaySpeed: 2000,
        cssEase: "linear",
        arrows: true,

        responsive: [
            {
                breakpoint: 1280,
                settings: {
                    slidesToShow: Math.min(deals.length, 4),
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: Math.min(deals.length, 3),
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: Math.min(deals.length, 2),
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <div className="w-full py-5 lg:px-20 px-4">

            {deals.length > 0 ? (

                <div className="w-full">

                    <Slider {...settings}>

                        {deals.map((item, index) => (
                            <div
                                key={item.id || item.dealId || index}
                                className="px-2 py-3"
                            >
                                <div className="h-full flex items-center justify-center">
                                    <DealCard deal={item} />
                                </div>
                            </div>
                        ))}

                    </Slider>

                </div>

            ) : (

                <div className="text-center py-10">
                    <p className="text-gray-500 text-lg">
                        No deals available right now.
                    </p>
                </div>

            )}

        </div>
    );
};

export default DealSlider;

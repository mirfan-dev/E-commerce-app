
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Banner from "./Banner/Banner";
import HomeCategory from "./HomeCategory/HomeCategory";
import TopBrand from "./TopBrands/Grid";
import ElectronicCategory from "./Electronic Category/ElectronicCategory";
import DealSlider from "./Deals/Deals";
import ChatBot from "../ChatBot/ChatBot";

import { useAppSelector } from "../../../Redux Toolkit/Store";

import {
    MessageCircle,
    Store
} from "lucide-react";

const Home = () => {
    const [showChatBot, setShowChatBot] = useState(false);

    const { homePage } = useAppSelector((store) => store);

    const navigate = useNavigate();

    const homePageData = homePage?.homePageData;

    const handleShowChatBot = () => {
        setShowChatBot((prev) => !prev);
    };

    const handleCloseChatBot = () => {
        setShowChatBot(false);
    };

    const becomeSellerClick = () => {
        navigate("/become-seller");
    };

    // Loading Screen
    if (homePage?.loading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="relative min-h-screen space-y-5 lg:space-y-10">

            {/* Electronic Categories */}
            {homePageData?.electricCategories?.length > 0 && (
                <ElectronicCategory />
            )}

            {/* Banner */}
            {/* <Banner /> */}

            {/* Top Brands / Grid */}
            {homePageData?.grid?.length > 0 && (
                <section>
                    <TopBrand />
                </section>
            )}

            {/* Today's Deals */}
            {homePageData?.deals?.length > 0 && (
                <section className="pt-10">

                    <h1 className="text-center text-lg lg:text-4xl font-bold text-[#00927c] pb-5 lg:pb-10">
                        Today's Deals
                    </h1>

                    <DealSlider />

                </section>
            )}

            {/* Shop By Category */}
            {homePageData?.shopByCategories?.length > 0 && (
                <section className="flex flex-col justify-center items-center py-12 lg:py-20 px-5 lg:px-20">

                    <h1 className="text-lg lg:text-4xl font-bold text-[#00927c] pb-5 lg:pb-20 text-center">
                        SHOP BY CATEGORY
                    </h1>

                    <HomeCategory />

                </section>
            )}

            {/* Become a Seller Banner */}
            <section className="relative h-[200px] lg:h-[450px] lg:px-20">

                <img
                    className="w-full h-full object-cover rounded-lg"
                    src="/seller_banner_image.jpg"
                    alt="Become a seller"
                />

                <div className="absolute top-1/2 left-6 lg:left-[15rem] -translate-y-1/2 font-semibold space-y-3">

                    <h1 className="text-xl lg:text-4xl">
                        Sell Your Product
                    </h1>

                    <p className="text-lg md:text-2xl">
                        With
                        <strong className="logo text-3xl md:text-5xl pl-2">
                            zosh bazzar
                        </strong>
                    </p>

                    <div className="pt-4">

                        <button
                            onClick={becomeSellerClick}
                            className="flex items-center gap-2 bg-[#00927c] hover:bg-[#007c69] text-white font-semibold px-5 py-3 rounded-lg transition-colors duration-300 shadow-md"
                        >
                            <Store size={20} />
                            Become Seller
                        </button>

                    </div>

                </div>

            </section>

            {/* Chatbot */}
            <section className="fixed bottom-5 right-5 lg:bottom-10 lg:right-10 z-50">

                {showChatBot ? (

                    <ChatBot handleClose={handleCloseChatBot} />

                ) : (

                    <button
                        onClick={handleShowChatBot}
                        aria-label="Open chat assistant"
                        className="h-14 w-14 lg:h-16 lg:w-16 flex justify-center items-center rounded-full bg-[#00927c] hover:bg-[#007c69] text-white shadow-lg transition-all duration-300 hover:scale-110"
                    >
                        <MessageCircle size={30} />
                    </button>

                )}

            </section>

        </div>
    );
};

export default Home;


import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { brands } from "../../../data/Filter/brand";
import { colors } from "../../../data/Filter/color";
import { price } from "../../../data/Filter/price";
import { discount } from "../../../data/Filter/discount";

const FilterSection = () => {
    const [expandColor, setExpandColor] = useState(false);
    const [expandBrand, setExpandBrand] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();

    // Update Filter
    const updateFilterParams = (name, value) => {
        const updatedParams = new URLSearchParams(searchParams);

        if (value) {
            updatedParams.set(name, value);
        } else {
            updatedParams.delete(name);
        }

        setSearchParams(updatedParams);
    };

    // Clear All Filters
    const clearAllFilters = () => {
        setSearchParams(new URLSearchParams());
    };

    // Check Selected Filter
    const isSelected = (name, value) => {
        return searchParams.get(name) === String(value);
    };

    // Reusable Radio Button
    const FilterRadio = ({ name, value, label, children }) => (
        <label className="flex items-center gap-2 py-1.5 cursor-pointer group">

            <input
                type="radio"
                name={name}
                value={value}
                checked={isSelected(name, value)}
                onChange={() => updateFilterParams(name, value)}
                className="w-4 h-4 accent-teal-600 cursor-pointer"
            />

            <span className="text-sm text-gray-700 group-hover:text-teal-600 transition">
                {label}
            </span>

            {children}

        </label>
    );

    return (
        <div className="w-full bg-white space-y-5">

            {/* Header */}
            <div className="flex items-center justify-between h-10 px-4 lg:px-9">

                <h2 className="text-lg font-semibold text-gray-800">
                    Filters
                </h2>

                <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-sm text-teal-600 font-semibold hover:text-teal-800 transition"
                >
                    Clear All
                </button>

            </div>

            <div className="border-b border-gray-200" />

            <div className="px-4 lg:px-9 space-y-6">

                {/* Brand Filter */}
                <section>

                    <h3 className="text-base font-bold text-teal-600 mb-3">
                        Brand
                    </h3>

                    <div className="space-y-1">

                        {brands
                            .slice(0, expandBrand ? brands.length : 5)
                            .map((item) => (
                                <FilterRadio
                                    key={item.value}
                                    name="brand"
                                    value={item.value}
                                    label={item.name}
                                />
                            ))}

                    </div>

                    {brands.length > 5 && (
                        <button
                            type="button"
                            onClick={() => setExpandBrand((prev) => !prev)}
                            className="mt-2 text-sm text-teal-600 hover:text-teal-900 font-medium"
                        >
                            {expandBrand
                                ? "Show less"
                                : `+ ${brands.length - 5} more`}
                        </button>
                    )}

                </section>

                <div className="border-b border-gray-200" />

                {/* Color Filter */}
                <section>

                    <h3 className="text-base font-bold text-teal-600 mb-3">
                        Color
                    </h3>

                    <div className="space-y-1">

                        {colors
                            .slice(0, expandColor ? colors.length : 5)
                            .map((item) => (
                                <FilterRadio
                                    key={item.name}
                                    name="color"
                                    value={item.name}
                                    label={item.name}
                                >
                                    <span
                                        style={{
                                            backgroundColor: item.hex,
                                        }}
                                        className="w-5 h-5 rounded-full border border-gray-300"
                                    />
                                </FilterRadio>
                            ))}

                    </div>

                    {colors.length > 5 && (
                        <button
                            type="button"
                            onClick={() => setExpandColor((prev) => !prev)}
                            className="mt-2 text-sm text-teal-600 hover:text-teal-900 font-medium"
                        >
                            {expandColor
                                ? "Show less"
                                : `+ ${colors.length - 5} more`}
                        </button>
                    )}

                </section>

                <div className="border-b border-gray-200" />

                {/* Price Filter */}
                <section>

                    <h3 className="text-base font-bold text-teal-600 mb-3">
                        Price
                    </h3>

                    <div className="space-y-1">

                        {price.map((item) => (
                            <FilterRadio
                                key={item.value}
                                name="price"
                                value={item.value}
                                label={item.name}
                            />
                        ))}

                    </div>

                </section>

                <div className="border-b border-gray-200" />

                {/* Discount Filter */}
                <section>

                    <h3 className="text-base font-bold text-teal-600 mb-3">
                        Discount
                    </h3>

                    <div className="space-y-1">

                        {discount.map((item) => (
                            <FilterRadio
                                key={item.value}
                                name="discount"
                                value={item.value}
                                label={item.name}
                            />
                        ))}

                    </div>

                </section>

            </div>

        </div>
    );
};

export default FilterSection;

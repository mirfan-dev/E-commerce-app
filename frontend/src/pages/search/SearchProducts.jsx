
import React, { useState } from "react";

import { searchProduct } from "../../../Redux Toolkit/Customer/ProductSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../Redux Toolkit/Store";

import ProductCard from "../Products/ProductCard/ProductCard";

const SearchProducts = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const dispatch = useAppDispatch();

  const { products } = useAppSelector((store) => store);

  const searchResults = products.searchProduct || [];

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Search products
  const handleProductSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    dispatch(searchProduct(query));
  };

  return (
    <div className="min-h-screen px-4 sm:px-8 lg:px-16">

      {/* Search Section */}
      <form
        onSubmit={handleProductSearch}
        className="flex justify-center py-8"
      >
        <div className="flex w-full lg:w-1/2">

          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="w-full px-5 py-3 bg-slate-100 border border-gray-200 rounded-l-md outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />

          <button
            type="submit"
            disabled={!searchQuery.trim()}
            className="px-6 py-3 bg-teal-600 text-white font-medium rounded-r-md hover:bg-teal-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Search
          </button>

        </div>
      </form>

      {/* Search Results */}
      <section>

        {searchResults.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center">

            {searchResults.map((item) => (
              <div key={item.id} className="w-full max-w-sm">
                <ProductCard item={item} />
              </div>
            ))}

          </div>

        ) : searchQuery.trim() ? (

          /* No Results */
          <div className="min-h-[60vh] flex flex-col justify-center items-center text-center gap-4">

            <div className="text-6xl">🔍</div>

            <h1 className="text-2xl font-bold text-gray-800">
              No Products Found
            </h1>

            <p className="text-gray-500">
              We couldn't find products matching "{searchQuery}".
            </p>

          </div>

        ) : (

          /* Initial State */
          <div className="min-h-[60vh] flex flex-col justify-center items-center text-center gap-4">

            <div className="text-6xl">🛍️</div>

            <h1 className="font-bold text-2xl sm:text-4xl text-gray-800">
              Search Products Here
            </h1>

            <p className="text-gray-500 text-sm">
              Find your favorite products by entering their name.
            </p>

          </div>

        )}

      </section>
    </div>
  );
};

export default SearchProducts;
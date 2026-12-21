import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiRotateCcw, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import UserContext from "../context/user.context";
import {
  getAllCategories,
  getAllProducts,
  getCategoryById,
} from "../services/product.service";
import { getWishlist } from "../services/storefront.service";
import { extractErrorMessage, PRODUCT_PAGE_SIZE } from "../services/helper.service";

const INITIAL_FILTERS = {
  brand: "",
  colors: "",
  sizes: "",
  minPrice: "",
  maxPrice: "",
  minDiscount: "",
  stock: "",
  sort: "newest",
  pageNumber: 0,
};

const Products = () => {
  const { isLogin } = useContext(UserContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = searchParams.get("category") || "";
  const urlSearch = searchParams.get("search") || "";

  const [categories, setCategories] = useState([]);
  const [categoryInfoState, setCategoryInfoState] = useState({ categoryId: "", data: null });
  const [products, setProducts] = useState([]);
  const [pageInfo, setPageInfo] = useState({ totalPages: 0, totalElements: 0, number: 0 });
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    let active = true;
    getAllCategories()
      .then((res) => {
        if (active) setCategories(res || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!urlCategory) {
      return undefined;
    }
    const matched = categories.find(
      (c) => c.categoryId?.toLowerCase() === urlCategory.toLowerCase()
    );
    if (!matched?.id) {
      return undefined;
    }
    let active = true;
    getCategoryById(matched.id)
      .then((cat) => {
        if (active) {
          setCategoryInfoState({ categoryId: urlCategory, data: cat });
        }
      })
      .catch(() => {
        if (active) {
          setCategoryInfoState({ categoryId: urlCategory, data: null });
        }
      });
    return () => {
      active = false;
    };
  }, [urlCategory, categories]);

  useEffect(() => {
    if (!isLogin) {
      return undefined;
    }
    let active = true;
    const fetchWishlist = () => {
      getWishlist()
        .then((wl) => {
          if (active) {
            setWishlistIds(new Set((wl?.products || []).map((p) => p.id)));
          }
        })
        .catch(() => {});
    };
    fetchWishlist();
    window.addEventListener("wishlist:updated", fetchWishlist);
    return () => {
      active = false;
      window.removeEventListener("wishlist:updated", fetchWishlist);
    };
  }, [isLogin]);

  useEffect(() => {
    let active = true;
    const trimmedSearch = urlSearch.trim();
    const delayMs = trimmedSearch ? 250 : 0;

    const timer = setTimeout(async () => {
      if (!active) return;
      setLoading(true);
      try {
        const res = await getAllProducts({
          ...filters,
          category: urlCategory,
          search: trimmedSearch,
          pageSize: PRODUCT_PAGE_SIZE,
        });
        if (!active) return;
        setProducts(res?.content || []);
        setPageInfo({
          totalPages: res?.totalPages || 0,
          totalElements: res?.totalElements || 0,
          number: res?.number || 0,
        });
      } catch (err) {
        if (active) {
          toast.error(extractErrorMessage(err, "Could not load products"));
        }
      } finally {
        if (active) setLoading(false);
      }
    }, delayMs);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [filters, urlCategory, urlSearch]);

  const selectedCategoryInfo =
    urlCategory && categoryInfoState.categoryId === urlCategory
      ? categoryInfoState.data
      : null;
  const effectiveWishlistIds = isLogin ? wishlistIds : new Set();

  const handleSearchChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set("search", value);
    } else {
      nextParams.delete("search");
    }
    setSearchParams(nextParams, { replace: true });
    setFilters((prev) => ({ ...prev, pageNumber: 0 }));
  };

  const handleCategoryChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set("category", value);
    } else {
      nextParams.delete("category");
    }
    setSearchParams(nextParams, { replace: true });
    setFilters((prev) => ({ ...prev, pageNumber: 0 }));
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      pageNumber: key === "pageNumber" ? value : 0,
    }));
  };

  const resetAll = () => {
    setSearchParams({});
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Product Catalog</h1>
          <p className="text-sm text-slate-500">
            {urlSearch.trim()
              ? `Search results for "${urlSearch.trim()}" (${pageInfo.totalElements})`
              : `${pageInfo.totalElements} item(s) matching your criteria`}
          </p>
          {selectedCategoryInfo && (
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Category: {selectedCategoryInfo.name} (Level {selectedCategoryInfo.level}
              {selectedCategoryInfo.parentCategory
                ? ` • Parent: ${selectedCategoryInfo.parentCategory.name}`
                : ""}
              )
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={urlSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Quick keyword search..."
              className="pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <select
            value={filters.sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
            <option value="rating">Most Rated</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 items-start">
        <aside className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-900 inline-flex items-center gap-1.5">
              <FiFilter className="w-4 h-4 text-indigo-600" /> Filters
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1"
            >
              <FiRotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category
            </label>
            <select
              value={urlCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.categoryId}>
                  {cat.name} ({cat.categoryId})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Brand / Description
            </label>
            <input
              type="text"
              value={filters.brand}
              onChange={(e) => updateFilter("brand", e.target.value)}
              placeholder="e.g. Apple, Sony..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Color
              </label>
              <input
                type="text"
                value={filters.colors}
                onChange={(e) => updateFilter("colors", e.target.value)}
                placeholder="Silver"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Size
              </label>
              <input
                type="text"
                value={filters.sizes}
                onChange={(e) => updateFilter("sizes", e.target.value)}
                placeholder="16-inch"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Min Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={filters.minPrice}
                onChange={(e) => updateFilter("minPrice", e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Max Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={filters.maxPrice}
                onChange={(e) => updateFilter("maxPrice", e.target.value)}
                placeholder="200000"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Min Discount %
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={filters.minDiscount}
                onChange={(e) => updateFilter("minDiscount", e.target.value)}
                placeholder="10"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Availability
              </label>
              <select
                value={filters.stock}
                onChange={(e) => updateFilter("stock", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"
              >
                <option value="">All</option>
                <option value="in_stock">In Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-2xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <p className="text-slate-700 font-semibold">No products found</p>
              <p className="text-sm text-slate-500">
                Try adjusting your filters or clearing the search query.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    wishlisted={effectiveWishlistIds.has(product.id)}
                    onWishlistChanged={(wl) =>
                      setWishlistIds(new Set((wl?.products || []).map((p) => p.id)))
                    }
                  />
                ))}
              </div>

              {pageInfo.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    type="button"
                    disabled={pageInfo.number <= 0}
                    onClick={() => updateFilter("pageNumber", pageInfo.number - 1)}
                    className="px-3.5 py-2 text-sm font-semibold rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-slate-600 px-3">
                    Page {pageInfo.number + 1} of {pageInfo.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={pageInfo.number + 1 >= pageInfo.totalPages}
                    onClick={() => updateFilter("pageNumber", pageInfo.number + 1)}
                    className="px-3.5 py-2 text-sm font-semibold rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

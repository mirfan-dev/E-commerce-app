import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCopy, FiPercent, FiShield, FiShoppingBag, FiTag, FiZap } from "react-icons/fi";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import UserContext from "../context/user.context";
import { getAllProducts } from "../services/product.service";
import {
  getAllCoupons,
  getAllDeals,
  getAllHomeCategories,
  getHomeData,
  getWishlist,
} from "../services/storefront.service";

const Home = () => {
  const { isLogin } = useContext(UserContext);
  const [homeData, setHomeData] = useState(null);
  const [homeCategories, setHomeCategories] = useState([]);
  const [deals, setDeals] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    const loadHome = async () => {
      setLoading(true);
      setLoadError("");
      try {
        const [homeRes, allHcRes, dealsRes, couponsRes, productsRes] =
          await Promise.allSettled([
            getHomeData(),
            getAllHomeCategories(),
            getAllDeals(),
            getAllCoupons(),
            getAllProducts({ pageNumber: 0, pageSize: 8, sort: "newest" }),
          ]);

        if (!active) return;
        if (homeRes.status === "fulfilled") setHomeData(homeRes.value);
        if (allHcRes.status === "fulfilled") setHomeCategories(allHcRes.value || []);
        if (dealsRes.status === "fulfilled") setDeals(dealsRes.value || []);
        if (couponsRes.status === "fulfilled") setCoupons(couponsRes.value || []);
        if (productsRes.status === "fulfilled") {
          setFeaturedProducts(productsRes.value?.content || []);
        } else {
          setLoadError("Unable to load storefront products. Please check that the backend server is running.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadHome();
    return () => {
      active = false;
    };
  }, []);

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

  const effectiveWishlistIds = isLogin ? wishlistIds : new Set();

  const handleWishlistChanged = (wl) => {
    setWishlistIds(new Set((wl?.products || []).map((p) => p.id)));
  };

  const copyCoupon = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(`Coupon ${code} copied!`);
    } catch {
      toast.success(`Use code: ${code}`);
    }
  };

  const activeDeals = deals.length > 0 ? deals : homeData?.deals || [];
  const electricCategories = homeData?.electricCategories || [];
  const gridBanners = homeData?.grid || [];
  const dealCategories = homeData?.dealCategories || [];

  const shownElsewhereIds = new Set(
    [...electricCategories, ...gridBanners].map((c) => c.id)
  );
  const rawShopCategories =
    homeData?.shopByCategories?.length > 0
      ? homeData.shopByCategories
      : homeCategories.filter((c) => !shownElsewhereIds.has(c.id));

  const seenCategoryIds = new Set();
  const displayCategories = [
    ...electricCategories,
    ...rawShopCategories,
    ...(activeDeals.length === 0 ? dealCategories : []),
  ].filter((cat) => {
    if (!cat?.id || seenCategoryIds.has(cat.id)) return false;
    seenCategoryIds.add(cat.id);
    return true;
  });

  return (
    <div className="space-y-12 pb-16">
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
              <FiZap className="w-3.5 h-3.5" /> Role-Aware E-Commerce Platform
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Next-Gen Electronics, Curated for Every Setup.
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              Explore flagship laptops, audio gear, and smart devices. Shop seamlessly with live stock tracking, coupon discounts, order lifecycle updates, and AI assistant support.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold shadow-lg transition-colors"
              >
                <FiShoppingBag className="w-4 h-4" />
                Browse Catalog
              </Link>
              <Link
                to="/deals"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition-colors"
              >
                <FiTag className="w-4 h-4" />
                Deals & Coupons
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur border border-white/10 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">
                Featured Items
              </p>
              <p className="text-3xl font-extrabold">{featuredProducts.length}+</p>
              <p className="text-xs text-slate-300">Ready to ship with live inventory</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur border border-white/10 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                Active Deals
              </p>
              <p className="text-3xl font-extrabold">{activeDeals.length}</p>
              <p className="text-xs text-slate-300">Category-wide promotional discounts</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur border border-white/10 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-amber-200 font-semibold">
                Promo Coupons
              </p>
              <p className="text-3xl font-extrabold">{coupons.length}</p>
              <p className="text-xs text-slate-300">Apply at checkout for instant savings</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur border border-white/10 space-y-1.5">
              <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                Role Security
              </p>
              <p className="text-lg font-bold flex items-center gap-1.5 pt-1">
                <FiShield className="w-5 h-5 text-sky-300" /> RBAC Active
              </p>
              <p className="text-xs text-slate-300">Admin & Customer dashboards</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {coupons.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Available Coupons</h2>
              <Link
                to="/deals"
                className="text-sm font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1"
              >
                All Deals <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coupons.slice(0, 3).map((c) => (
                <div
                  key={c.id}
                  className="bg-white border border-dashed border-indigo-300 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                      <FiPercent className="w-3 h-3" /> {c.discountPercentage}% OFF
                    </div>
                    <p className="font-mono text-base font-bold text-slate-900">{c.code}</p>
                    <p className="text-xs text-slate-500">
                      Min order ₹{c.minimumOrderValue || 0}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCoupon(c.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                  >
                    <FiCopy className="w-3.5 h-3.5" /> Copy
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {(activeDeals.length > 0 || gridBanners.length > 0) && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Hot Deals & Highlights</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeDeals.map((deal) => (
                <Link
                  key={deal.id}
                  to={`/products?category=${encodeURIComponent(
                    deal.category?.categoryId || ""
                  )}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="h-36 bg-slate-100 overflow-hidden relative">
                    {deal.category?.image ? (
                      <img
                        src={deal.category.image}
                        alt={deal.category?.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-indigo-300 bg-indigo-50 font-bold text-2xl">
                        {deal.discount}% OFF
                      </div>
                    )}
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-600 text-white">
                      Save {deal.discount}%
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900">
                      {deal.category?.name || "Special Deal"}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Explore discounted items
                    </p>
                  </div>
                </Link>
              ))}

              {gridBanners.map((item) => (
                <Link
                  key={item.id}
                  to={`/products?category=${encodeURIComponent(item.categoryId || "")}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="h-36 bg-slate-100 overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-500 font-semibold">
                        {item.name}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-indigo-600 mt-0.5">Shop collection →</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {displayCategories.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Shop by Category</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {displayCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.categoryId || "")}`}
                  className="bg-white rounded-2xl border border-slate-200 p-4 text-center hover:border-indigo-300 hover:shadow-sm transition-all space-y-2"
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-16 h-16 mx-auto rounded-xl object-cover bg-slate-100"
                    />
                  ) : (
                    <div className="w-16 h-16 mx-auto rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg">
                      {(cat.name || "C").charAt(0).toUpperCase()}
                    </div>
                  )}
                  <p className="text-sm font-semibold text-slate-800 truncate">
                    {cat.name}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Latest Products</h2>
              <p className="text-xs text-slate-500">
                Fresh arrivals from our electronics catalog
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1"
            >
              View All <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-2xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ) : loadError ? (
            <div className="bg-rose-50 rounded-2xl border border-rose-200 p-8 text-center space-y-2">
              <p className="text-rose-700 font-semibold">{loadError}</p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <p className="text-slate-600 font-medium">
                No products have been added yet.
              </p>
              <p className="text-xs text-slate-500">
                Sign in as an Administrator (`ROLE_ADMIN`) to create products, categories, coupons, and storefront deals.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlisted={effectiveWishlistIds.has(product.id)}
                  onWishlistChanged={handleWishlistChanged}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;

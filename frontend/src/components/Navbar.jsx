import { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiLogOut,
  FiMenu,
  FiMessageSquare,
  FiPackage,
  FiSearch,
  FiShield,
  FiShoppingCart,
  FiTag,
  FiUser,
  FiX,
} from "react-icons/fi";
import toast from "react-hot-toast";
import UserContext from "../context/user.context";
import { getUserCart } from "../services/cart.service";
import { getWishlist } from "../services/storefront.service";
import { getUserImageUrl } from "../services/helper.service";

const Navbar = ({ onOpenChat }) => {
  const { isLogin, currentUser, adminData, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [failedAvatarKey, setFailedAvatarKey] = useState("");

  const avatarKey = `${currentUser?.userId || ""}:${currentUser?.imageName || ""}`;
  const showAvatar = Boolean(
    currentUser?.userId && currentUser?.imageName && failedAvatarKey !== avatarKey
  );
  const displayedCartCount = isLogin ? cartCount : 0;
  const displayedWishlistCount = isLogin ? wishlistCount : 0;

  useEffect(() => {
    if (!isLogin) {
      return undefined;
    }

    let active = true;
    const fetchCount = async () => {
      try {
        const cart = await getUserCart();
        if (active) setCartCount(cart?.totalItem || 0);
      } catch {
        if (active) setCartCount(0);
      }
    };
    const fetchWishlistCount = async () => {
      try {
        const wl = await getWishlist();
        if (active) setWishlistCount(wl?.products?.length || 0);
      } catch {
        if (active) setWishlistCount(0);
      }
    };

    fetchCount();
    fetchWishlistCount();
    const onCartUpdated = () => fetchCount();
    const onWishlistUpdated = () => fetchWishlistCount();
    window.addEventListener("cart:updated", onCartUpdated);
    window.addEventListener("wishlist:updated", onWishlistUpdated);
    return () => {
      active = false;
      window.removeEventListener("cart:updated", onCartUpdated);
      window.removeEventListener("wishlist:updated", onWishlistUpdated);
    };
  }, [isLogin]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/products");
    }
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    setMobileOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-extrabold">
                EH
              </span>
              <span>ElectroHub</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <NavLink to="/" className={linkClass} end>
                Home
              </NavLink>
              <NavLink to="/products" className={linkClass}>
                Products
              </NavLink>
              <NavLink to="/deals" className={linkClass}>
                <span className="inline-flex items-center gap-1">
                  <FiTag className="w-3.5 h-3.5" />
                  Deals
                </span>
              </NavLink>
              <NavLink to="/assistant" className={linkClass}>
                <span className="inline-flex items-center gap-1">
                  <FiMessageSquare className="w-3.5 h-3.5" />
                  AI Chat
                </span>
              </NavLink>
            </nav>
          </div>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md relative"
          >
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search laptops, audio, accessories..."
              className="w-full pl-9 pr-20 py-2 text-sm bg-slate-100 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Search
            </button>
          </form>

          <div className="hidden lg:flex items-center gap-2">
            {onOpenChat && (
              <button
                type="button"
                onClick={onOpenChat}
                className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                title="Open AI Assistant"
              >
                <FiMessageSquare className="w-5 h-5" />
              </button>
            )}

            {isLogin ? (
              <>
                <Link
                  to="/wishlist"
                  className="relative p-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Wishlist"
                >
                  <FiHeart className="w-5 h-5" />
                  {displayedWishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold bg-rose-600 text-white rounded-full">
                      {displayedWishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/cart"
                  className="relative p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="Shopping Cart"
                >
                  <FiShoppingCart className="w-5 h-5" />
                  {displayedCartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold bg-indigo-600 text-white rounded-full">
                      {displayedCartCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/orders"
                  className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  <FiPackage className="w-4 h-4" />
                  Orders
                </Link>

                {adminData && (
                  <Link
                    to="/admin"
                    className="px-3 py-1.5 text-sm font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-lg inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FiShield className="w-4 h-4" />
                    Admin
                  </Link>
                )}

                <Link
                  to="/profile"
                  className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition-colors"
                >
                  {showAvatar ? (
                    <img
                      src={getUserImageUrl(currentUser.userId, currentUser.imageName)}
                      alt={currentUser.name}
                      onError={() => setFailedAvatarKey(avatarKey)}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">
                      {(currentUser?.name || "U").charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">
                    {currentUser?.name || "Account"}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Sign Out"
                >
                  <FiLogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-3.5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-20 py-2 text-sm bg-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-md"
              >
                Go
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
              >
                Products
              </Link>
              <Link
                to="/deals"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
              >
                Deals & Coupons
              </Link>
              <Link
                to="/assistant"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
              >
                AI Assistant
              </Link>
              {isLogin ? (
                <>
                  <Link
                    to="/cart"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
                  >
                    Cart ({displayedCartCount})
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
                  >
                    Wishlist ({displayedWishlistCount})
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium rounded-lg bg-slate-50 text-slate-700 inline-flex items-center gap-1"
                  >
                    <FiUser className="w-4 h-4" /> Profile
                  </Link>
                  {adminData && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="col-span-2 px-3 py-2 text-sm font-semibold rounded-lg bg-amber-100 text-amber-900"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="col-span-2 px-3 py-2 text-sm font-semibold rounded-lg bg-rose-50 text-rose-700 text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-semibold rounded-lg bg-slate-100 text-slate-800 text-center"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-semibold rounded-lg bg-indigo-600 text-white text-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

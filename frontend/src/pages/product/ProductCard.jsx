import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiBox, FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";
import UserContext from "../context/user.context";
import { addItemToCart } from "../services/cart.service";
import { toggleWishlistProduct } from "../services/storefront.service";
import {
  extractErrorMessage,
  formatCurrency,
  getProductImageUrl,
} from "../services/helper.service";

const ProductCard = ({ product, wishlisted = false, onWishlistChanged }) => {
  const { isLogin } = useContext(UserContext);
  const navigate = useNavigate();
  const [failedImgKey, setFailedImgKey] = useState("");
  const [adding, setAdding] = useState(false);
  const [togglingWish, setTogglingWish] = useState(false);

  const imgKey = `${product?.id || ""}:${product?.productImageName || ""}`;
  const imgError = failedImgKey === imgKey;
  const categoryLabel =
    typeof product?.category === "object"
      ? product?.category?.name || product?.category?.categoryId
      : product?.category3 || product?.category2 || product?.category || "Electronics";

  const inStock = (product?.quantity ?? 0) > 0;
  const firstSize =
    product?.sizes
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean)[0] || "Standard";

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLogin) {
      toast.error("Please sign in to add items to your cart");
      navigate("/login");
      return;
    }
    if (!inStock) {
      toast.error("This product is out of stock");
      return;
    }
    setAdding(true);
    try {
      await addItemToCart({
        productId: product.id,
        sizes: firstSize,
        quantity: 1,
      });
      window.dispatchEvent(new Event("cart:updated"));
      toast.success("Added to cart");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not add item to cart"));
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLogin) {
      toast.error("Please sign in to save items to your wishlist");
      navigate("/login");
      return;
    }
    setTogglingWish(true);
    try {
      const updated = await toggleWishlistProduct(product.id);
      const exists = (updated?.products || []).some((p) => p.id === product.id);
      if (onWishlistChanged) {
        onWishlistChanged(updated);
      }
      window.dispatchEvent(new Event("wishlist:updated"));
      toast.success(exists ? "Saved to wishlist" : "Removed from wishlist");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not update wishlist"));
    } finally {
      setTogglingWish(false);
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col">
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-[4/3] bg-slate-100 overflow-hidden flex items-center justify-center"
      >
        {product?.productImageName && !imgError ? (
          <img
            src={getProductImageUrl(product.id, product.productImageName)}
            alt={product.title}
            onError={() => setFailedImgKey(imgKey)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-400">
            <FiBox className="w-10 h-10 mb-1" />
            <span className="text-xs">No Image</span>
          </div>
        )}

        {(product?.discoutPercentage || 0) > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-bold bg-emerald-600 text-white rounded-full">
            {Math.round(product.discoutPercentage)}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          disabled={togglingWish}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur shadow-sm transition-colors ${
            wishlisted
              ? "bg-rose-600 text-white"
              : "bg-white/90 text-slate-600 hover:text-rose-600"
          }`}
          title="Toggle Wishlist"
        >
          <FiHeart className="w-4 h-4" />
        </button>

        {!inStock && (
          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 text-xs font-semibold bg-rose-600/90 text-white rounded-full">
            Out of Stock
          </span>
        )}
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
            <span className="truncate font-medium text-indigo-600">
              {categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-amber-600 font-medium shrink-0">
              <FiStar className="w-3.5 h-3.5" />
              {product.numberOfRatings || 0}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="font-semibold text-slate-900 hover:text-indigo-600 line-clamp-1 transition-colors"
          >
            {product.title}
          </Link>
          <p className="text-xs text-slate-500 line-clamp-2 mt-1">
            {product.description || "High quality electronic product."}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold text-slate-900">
              {formatCurrency(product.sellingPrice)}
            </div>
            {product.mrpPrice > product.sellingPrice && (
              <div className="text-xs text-slate-400 line-through">
                {formatCurrency(product.mrpPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={adding || !inStock}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
          >
            <FiShoppingCart className="w-3.5 h-3.5" />
            {adding ? "Adding..." : inStock ? "Add" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

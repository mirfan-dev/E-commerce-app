import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import { addItemToCart } from "../services/cart.service";

import {
  extractErrorMessage,
  formatCurrency,
  getProductImageUrl,
} from "../services/helper.service";
import { getWishlist, toggleWishlistProduct } from "../../services/wishlist.service";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [failedImgKeys, setFailedImgKeys] = useState({});

  useEffect(() => {
    let active = true;
    getWishlist()
      .then((data) => {
        if (active) setWishlist(data);
      })
      .catch((err) => {
        if (active) toast.error(extractErrorMessage(err, "Could not load wishlist"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRemove = async (productId) => {
    setBusyId(productId);
    try {
      const updated = await toggleWishlistProduct(productId);
      setWishlist(updated);
      window.dispatchEvent(new Event("wishlist:updated"));
      toast.success("Removed from wishlist");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to remove item"));
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveToCart = async (product) => {
    setBusyId(product.id);
    try {
      const firstSize =
        product?.sizes
          ?.split(",")
          .map((s) => s.trim())
          .filter(Boolean)[0] || "Standard";
      await addItemToCart({
        productId: product.id,
        sizes: firstSize,
        quantity: 1,
      });
      const updated = await toggleWishlistProduct(product.id);
      setWishlist(updated);
      window.dispatchEvent(new Event("cart:updated"));
      window.dispatchEvent(new Event("wishlist:updated"));
      toast.success("Moved to cart");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not move item to cart"));
    } finally {
      setBusyId(null);
    }
  };

  const products = wishlist?.products || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FiHeart className="text-rose-600" /> My Wishlist
          </h1>
          <p className="text-sm text-slate-500">
            {products.length} saved item(s)
          </p>
        </div>
        <Link
          to="/products"
          className="px-4 py-2 text-sm font-semibold rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          Explore More
        </Link>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-slate-700 font-semibold">Your wishlist is empty</p>
          <p className="text-sm text-slate-500">
            Tap the heart icon on any product to save it for later.
          </p>
          <Link
            to="/products"
            className="inline-block px-5 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => {
            const imgKey = `${product.id}:${product.productImageName || ""}`;
            return (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
            >
              <Link
                to={`/products/${product.id}`}
                className="h-44 bg-slate-100 flex items-center justify-center overflow-hidden"
              >
                {product.productImageName && !failedImgKeys[imgKey] ? (
                  <img
                    src={getProductImageUrl(product.id, product.productImageName)}
                    alt={product.title}
                    onError={() =>
                      setFailedImgKeys((prev) => ({ ...prev, [imgKey]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FiBox className="w-10 h-10 text-slate-400" />
                )}
              </Link>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <Link
                    to={`/products/${product.id}`}
                    className="font-bold text-slate-900 hover:text-indigo-600 line-clamp-1"
                  >
                    {product.title}
                  </Link>
                  <p className="text-base font-bold text-slate-900 mt-1">
                    {formatCurrency(product.sellingPrice)}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={busyId === product.id || (product.quantity ?? 0) <= 0}
                    onClick={() => handleMoveToCart(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500"
                  >
                    <FiShoppingCart className="w-3.5 h-3.5" />
                    {(product.quantity ?? 0) > 0 ? "Move to Cart" : "Out of Stock"}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === product.id}
                    onClick={() => handleRemove(product.id)}
                    className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                    title="Remove from wishlist"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wishlist;

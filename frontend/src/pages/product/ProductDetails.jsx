import { useCallback, useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiBox,
  FiCpu,
  FiEdit2,
  FiHeart,
  FiShoppingCart,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import toast from "react-hot-toast";
import ChatBotPanel from "../components/ChatBotPanel";
import UserContext from "../context/user.context";
import { addItemToCart } from "../services/cart.service";
import { getProductById } from "../services/product.service";
import {
  createReview,
  deleteReview,
  getReviewsByProduct,
  getWishlist,
  toggleWishlistProduct,
  updateReview,
} from "../services/storefront.service";
import {
  extractErrorMessage,
  formatCurrency,
  formatDate,
  getProductImageUrl,
} from "../services/helper.service";

const ProductDetailContent = ({ productId }) => {
  const navigate = useNavigate();
  const { isLogin, currentUser, adminData } = useContext(UserContext);

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState("Standard");
  const [quantity, setQuantity] = useState(1);
  const [failedImgKey, setFailedImgKey] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [showAi, setShowAi] = useState(false);

  const [reviewForm, setReviewForm] = useState({ reviewText: "", reviewRating: 5 });
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadProductAndReviews = useCallback(async () => {
    try {
      const [prod, revList] = await Promise.all([
        getProductById(productId),
        getReviewsByProduct(productId),
      ]);
      setProduct(prod);
      setReviews(revList || []);
      const sizeList = (prod?.sizes || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      setSelectedSize(sizeList[0] || "Standard");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Product not found"));
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    let active = true;
    Promise.all([getProductById(productId), getReviewsByProduct(productId)])
      .then(([prod, revList]) => {
        if (!active) return;
        setProduct(prod);
        setReviews(revList || []);
        const sizeList = (prod?.sizes || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        setSelectedSize(sizeList[0] || "Standard");
      })
      .catch((err) => {
        if (active) toast.error(extractErrorMessage(err, "Product not found"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [productId]);

  useEffect(() => {
    if (!isLogin) {
      return undefined;
    }
    let active = true;
    getWishlist()
      .then((wl) => {
        if (active) {
          setWishlisted((wl?.products || []).some((p) => p.id === productId));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [isLogin, productId]);

  const effectiveWishlisted = isLogin && wishlisted;
  const imgKey = `${product?.id || ""}:${product?.productImageName || ""}`;
  const imgError = failedImgKey === imgKey;

  const handleAddToCart = async () => {
    if (!isLogin) {
      toast.error("Please sign in to add items to your cart");
      navigate("/login");
      return;
    }
    setAdding(true);
    try {
      await addItemToCart({
        productId: product.id,
        sizes: selectedSize,
        quantity,
      });
      window.dispatchEvent(new Event("cart:updated"));
      toast.success("Added to cart");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to add item to cart"));
    } finally {
      setAdding(false);
    }
  };

  const handleToggleWishlist = async () => {
    if (!isLogin) {
      toast.error("Please sign in to manage your wishlist");
      navigate("/login");
      return;
    }
    try {
      const wl = await toggleWishlistProduct(product.id);
      const exists = (wl?.products || []).some((p) => p.id === product.id);
      setWishlisted(exists);
      window.dispatchEvent(new Event("wishlist:updated"));
      toast.success(exists ? "Added to wishlist" : "Removed from wishlist");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to update wishlist"));
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isLogin) {
      toast.error("Please sign in to submit a review");
      navigate("/login");
      return;
    }
    if (!reviewForm.reviewText.trim()) {
      toast.error("Please enter review text");
      return;
    }

    setSubmittingReview(true);
    try {
      if (editingReviewId) {
        await updateReview(editingReviewId, {
          reviewText: reviewForm.reviewText.trim(),
          reviewRating: Number(reviewForm.reviewRating),
        });
        toast.success("Review updated");
      } else {
        await createReview(product.id, {
          reviewText: reviewForm.reviewText.trim(),
          reviewRating: Number(reviewForm.reviewRating),
        });
        toast.success("Review submitted");
      }
      setReviewForm({ reviewText: "", reviewRating: 5 });
      setEditingReviewId(null);
      await loadProductAndReviews();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not save review"));
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(reviewId);
      toast.success("Review deleted");
      await loadProductAndReviews();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not delete review"));
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="h-96 rounded-2xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Product not found</h2>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
        >
          <FiArrowLeft /> Back to Catalog
        </Link>
      </div>
    );
  }

  const sizeOptions = (product.sizes || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const inStock = (product.quantity ?? 0) > 0;

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600"
      >
        <FiArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden flex items-center justify-center">
          {product.productImageName && !imgError ? (
            <img
              src={getProductImageUrl(product.id, product.productImageName)}
              alt={product.title}
              onError={() => setFailedImgKey(imgKey)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center text-slate-400">
              <FiBox className="w-16 h-16 mb-2" />
              <span className="text-sm">No Product Image</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {[product.category, product.category2, product.category3]
                .map((cat) =>
                  typeof cat === "object" && cat !== null
                    ? cat.name || cat.categoryId || ""
                    : cat
                )
                .filter(Boolean)
                .map((label, idx) => (
                  <span
                    key={`${label}-${idx}`}
                    className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700"
                  >
                    {label}
                  </span>
                ))}
              {product.color && (
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  Color: {product.color}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {product.title}
            </h1>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                <FiStar className="w-3.5 h-3.5" />{" "}
                {avgRating ? `${avgRating} (${reviews.length})` : `${reviews.length} Reviews`}
              </span>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                  inStock
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {inStock ? `${product.quantity} in stock` : "Out of stock"}
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">
                {formatCurrency(product.sellingPrice)}
              </span>
              {product.mrpPrice > product.sellingPrice && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    {formatCurrency(product.mrpPrice)}
                  </span>
                  <span className="text-sm font-bold text-emerald-600">
                    {Math.round(product.discoutPercentage || 0)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {product.description || "No detailed description provided."}
            </p>

            {sizeOptions.length > 0 && (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Select Variant / Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold border transition-colors ${
                        selectedSize === sz
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-slate-300 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Quantity
              </label>
              <div className="inline-flex items-center border border-slate-300 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-100 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(Math.max(1, product.quantity || 1), q + 1)
                    )
                  }
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-100 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={adding || !inStock}
              className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm disabled:bg-slate-200 disabled:text-slate-500 transition-colors"
            >
              <FiShoppingCart className="w-4 h-4" />
              {adding ? "Adding..." : inStock ? "Add to Cart" : "Out of Stock"}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                effectiveWishlisted
                  ? "border-rose-300 bg-rose-50 text-rose-700"
                  : "border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <FiHeart className="w-4 h-4" />
              {effectiveWishlisted ? "Saved" : "Wishlist"}
            </button>

            <button
              type="button"
              onClick={() => setShowAi((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-sm font-semibold transition-colors"
            >
              <FiCpu className="w-4 h-4" />
              Ask AI
            </button>
          </div>
        </div>
      </div>

      {showAi && (
        <div className="flex justify-end">
          <ChatBotPanel
            productId={product.id}
            productTitle={product.title}
            onClose={() => setShowAi(false)}
          />
        </div>
      )}

      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Customer Reviews</h2>
            <p className="text-xs text-slate-500">
              {reviews.length} verified review(s)
            </p>
          </div>
        </div>

        {isLogin ? (
          <form
            onSubmit={handleReviewSubmit}
            className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {editingReviewId ? "Edit Your Review" : "Write a Review"}
              </h3>
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-700">
                  Rating:
                </label>
                <select
                  value={reviewForm.reviewRating}
                  onChange={(e) =>
                    setReviewForm((prev) => ({
                      ...prev,
                      reviewRating: Number(e.target.value),
                    }))
                  }
                  className="px-2.5 py-1 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              rows={3}
              value={reviewForm.reviewText}
              onChange={(e) =>
                setReviewForm((prev) => ({ ...prev, reviewText: e.target.value }))
              }
              placeholder="Share your experience with this product..."
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={submittingReview}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {submittingReview
                  ? "Saving..."
                  : editingReviewId
                    ? "Update Review"
                    : "Submit Review"}
              </button>
              {editingReviewId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingReviewId(null);
                    setReviewForm({ reviewText: "", reviewRating: 5 });
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-xl border border-slate-300 text-slate-700 hover:bg-white"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
            <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
              Sign in
            </Link>{" "}
            to write a review for this product.
          </div>
        )}

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-sm text-slate-500">No reviews yet. Be the first!</p>
          ) : (
            reviews.map((rev) => {
              const isOwner =
                currentUser?.userId && rev.user?.userId === currentUser.userId;
              const canDelete = isOwner || adminData;

              return (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-slate-900">
                        {rev.user?.name || "Customer"}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-xs font-bold">
                        ★ {rev.rating}
                      </span>
                      <span className="text-xs text-slate-400">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{rev.reviewText}</p>
                  </div>

                  {(isOwner || canDelete) && (
                    <div className="flex items-center gap-2 shrink-0">
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingReviewId(rev.id);
                            setReviewForm({
                              reviewText: rev.reviewText,
                              reviewRating: Math.min(5, Math.max(1, Math.round(Number(rev.rating || 5)))),
                            });
                          }}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                          title="Edit Review"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(rev.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                          title={adminData && !isOwner ? "Admin Delete Review" : "Delete Review"}
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

const ProductDetail = () => {
  const { productId } = useParams();
  return <ProductDetailContent key={productId} productId={productId} />;
};

export default ProductDetail;


import React from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { deleteReview } from "../../../Redux Toolkit/Customer/ReviewSlice";

const ProductReviewCard = ({ item }) => {
  const { user } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();

  const handleDeleteReview = () => {
    const jwt = localStorage.getItem("jwt") || "";

    dispatch(
      deleteReview({
        reviewId: item.id,
        jwt,
      })
    );
  };

  const fullName = item?.user?.fullName || "Anonymous";
  const firstLetter = fullName.charAt(0).toUpperCase();

  return (
    <div className="flex justify-between gap-4 border-b border-gray-200 py-5">
      {/* Review details */}
      <div className="flex gap-4 flex-1 min-w-0">
        {/* User avatar */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-purple-600 flex items-center justify-center text-white text-xl font-semibold">
            {firstLetter}
          </div>
        </div>

        {/* Review content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h3 className="font-semibold text-base md:text-lg text-gray-800">
              {fullName}
            </h3>

            <p className="text-sm text-gray-500">
              {item?.createdAt
                ? new Date(item.createdAt).toLocaleDateString()
                : ""}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex text-yellow-500">
              {Array.from({ length: 5 }, (_, index) => {
                const rating = Number(item?.rating) || 0;
                const filled = rating >= index + 1;
                const halfFilled =
                  rating >= index + 0.5 && rating < index + 1;

                return (
                  <span key={index} className="text-xl">
                    {filled ? (
                      "★"
                    ) : halfFilled ? (
                      "◐"
                    ) : (
                      "☆"
                    )}
                  </span>
                );
              })}
            </div>

            <span className="text-sm text-gray-600">
              ({item?.rating || 0}/5)
            </span>
          </div>

          {/* Review text */}
          <p className="text-sm md:text-base text-gray-700 break-words">
            {item?.reviewText}
          </p>

          {/* Review images */}
          {item?.productImages?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {item.productImages.map((image, index) => (
                <img
                  key={`${image}-${index}`}
                  className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg border border-gray-200"
                  src={image}
                  alt={`Review image ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete button */}
      {item?.user?.id === user?.user?.id && (
        <button
          type="button"
          onClick={handleDeleteReview}
          title="Delete review"
          aria-label="Delete review"
          className="flex-shrink-0 h-9 w-9 flex items-center justify-center rounded-full text-red-600 hover:bg-red-50 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3m-9 0h12"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default ProductReviewCard;

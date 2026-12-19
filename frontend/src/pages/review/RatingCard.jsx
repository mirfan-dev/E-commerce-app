
import React from "react";

const RatingCard = ({ totalReview = 0 }) => {
  const ratings = [
    {
      label: "Excellent",
      percentage: 40,
      count: 19259,
      color: "bg-green-500",
    },
    {
      label: "Very Good",
      percentage: 30,
      count: 19259,
      color: "bg-green-500",
    },
    {
      label: "Good",
      percentage: 25,
      count: 19259,
      color: "bg-yellow-600",
    },
    {
      label: "Average",
      percentage: 21,
      count: 19259,
      color: "bg-orange-500",
    },
    {
      label: "Poor",
      percentage: 10,
      count: 19259,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="border border-gray-200 p-5 rounded-lg bg-white">
      {/* Overall rating */}
      <div className="flex flex-wrap items-center gap-3 pb-8">
        <div className="flex items-center">
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className="text-yellow-500 text-2xl"
            >
              {index < 4 ? "★" : "☆"}
            </span>
          ))}
        </div>

        <p className="text-sm text-gray-500">
          {totalReview} Ratings
        </p>
      </div>

      {/* Rating breakdown */}
      <div className="space-y-5">
        {ratings.map((rating) => (
          <div
            key={rating.label}
            className="grid grid-cols-[75px_1fr_55px] sm:grid-cols-[90px_1fr_65px] items-center gap-3"
          >
            {/* Rating label */}
            <p className="text-sm text-gray-700">
              {rating.label}
            </p>

            {/* Progress bar */}
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${rating.color}`}
                style={{
                  width: `${Math.min(100, Math.max(0, rating.percentage))}%`,
                }}
              />
            </div>

            {/* Rating count */}
            <p className="text-xs sm:text-sm text-gray-500 text-right">
              {rating.count.toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingCard;

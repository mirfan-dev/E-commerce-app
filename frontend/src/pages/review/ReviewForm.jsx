
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import { uploadToCloudinary } from "../../../util/uploadToCloudnary";
import { useAppDispatch } from "../../../Redux Toolkit/Store";
import { createReview } from "../../../Redux Toolkit/Customer/ReviewSlice";
import { useNavigate, useParams } from "react-router-dom";

const ReviewForm = () => {
  const [uploadingImage, setUploadingImage] = useState(false);

  const dispatch = useAppDispatch();
  const { productId } = useParams();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      reviewText: "",
      reviewRating: 0,
      productImages: [],
    },

    validationSchema: Yup.object({
      reviewText: Yup.string()
        .required("Review text is required")
        .min(10, "Review must be at least 10 characters long"),

      reviewRating: Yup.number()
        .required("Rating is required")
        .min(0.5, "Please select a rating")
        .max(5, "Rating cannot be more than 5"),

      productImages: Yup.array().of(Yup.string()),
    }),

    onSubmit: async (values) => {
      if (!productId) return;

      try {
        await dispatch(
          createReview({
            productId: Number(productId),
            review: values,
            jwt: localStorage.getItem("jwt") || "",
            navigate,
          })
        );
      } catch (error) {
        console.error("Error submitting review:", error);
      }
    },
  });

  // Upload image
  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    setUploadingImage(true);

    try {
      const image = await uploadToCloudinary(file);

      if (image) {
        formik.setFieldValue("productImages", [
          ...formik.values.productImages,
          image,
        ]);
      }
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Image upload failed. Please try again.");
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  // Remove image
  const handleRemoveImage = (index) => {
    const updatedImages = formik.values.productImages.filter(
      (_, imageIndex) => imageIndex !== index
    );

    formik.setFieldValue("productImages", updatedImages);
  };

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="mt-5 space-y-6"
    >
      {/* Review text */}
      <div>
        <label
          htmlFor="reviewText"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Your Review
        </label>

        <textarea
          id="reviewText"
          name="reviewText"
          rows={4}
          placeholder="Write your product review here..."
          value={formik.values.reviewText}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={`w-full px-4 py-3 border rounded-lg outline-none resize-none focus:ring-2 focus:ring-blue-500 ${
            formik.touched.reviewText && formik.errors.reviewText
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {formik.touched.reviewText && formik.errors.reviewText && (
          <p className="text-sm text-red-500 mt-1">
            {formik.errors.reviewText}
          </p>
        )}
      </div>

      {/* Rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Rating
        </label>

        <div className="flex items-center gap-3">
          <input
            type="range"
            name="reviewRating"
            min="0"
            max="5"
            step="0.5"
            value={formik.values.reviewRating}
            onChange={(event) =>
              formik.setFieldValue(
                "reviewRating",
                Number(event.target.value)
              )
            }
            onBlur={() => formik.setFieldTouched("reviewRating", true)}
            className="w-48 accent-yellow-500 cursor-pointer"
          />

          <span className="font-semibold text-yellow-600">
            {formik.values.reviewRating}/5
          </span>
        </div>

        <div className="flex items-center gap-1 mt-1">
          {Array.from({ length: 5 }, (_, index) => {
            const rating = formik.values.reviewRating;

            return (
              <span
                key={index}
                className="text-2xl text-yellow-500"
              >
                {rating >= index + 1
                  ? "★"
                  : rating >= index + 0.5
                  ? "◐"
                  : "☆"}
              </span>
            );
          })}
        </div>

        {formik.touched.reviewRating && formik.errors.reviewRating && (
          <p className="text-sm text-red-500 mt-1">
            {formik.errors.reviewRating}
          </p>
        )}
      </div>

      {/* Image upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Upload Product Images
        </label>

        <div className="flex flex-wrap gap-4">
          {/* Upload button */}
          <label
            htmlFor="fileInput"
            className={`w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg ${
              uploadingImage
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer hover:bg-gray-50"
            }`}
          >
            {uploadingImage ? (
              <div className="w-7 h-7 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5V19a2 2 0 002 2h14a2 2 0 002-2v-2.5M12 16V4m0 0L7 9m5-5l5 5"
                  />
                </svg>
                <span className="text-xs text-gray-600 mt-1">
                  Add Image
                </span>
              </>
            )}
          </label>

          <input
            type="file"
            id="fileInput"
            accept="image/*"
            onChange={handleImageChange}
            disabled={uploadingImage}
            className="hidden"
          />

          {/* Uploaded images */}
          {formik.values.productImages.map((image, index) => (
            <div key={`${image}-${index}`} className="relative">
              <img
                src={image}
                alt={`Product image ${index + 1}`}
                className="w-24 h-24 object-cover rounded-lg border"
              />

              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600 shadow"
                aria-label="Remove image"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={formik.isSubmitting || uploadingImage}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {formik.isSubmitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;

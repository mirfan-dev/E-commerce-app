import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { registerUser } from "../services/user.service";
import toast from "react-hot-toast";

const SignUp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  let [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmedPassword: "",
    about: "",
    gender: "",
  });

  const handleChange = (event, property) => {
    setData((prev) => ({
      ...prev,
      [property]: event.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!data.email || !data.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!data.password || !data.password.trim()) {
      toast.error("Password is required");
      return;
    }
    if (!data.confirmedPassword || !data.confirmedPassword.trim()) {
      toast.error("ConfirmedPassword is required");
      return;
    }
    if (data.password !== data.confirmedPassword) {
      toast.error("Password and Confirmed password not match");
      return;
    }

    setLoading(true);

    try {
      await registerUser(data);

      toast.success("User Created Successfully !!");

      navigate("/otp", {
        state: {
          email: data.email,
        },
      });
    } catch (err) {
      console.log(err);
      toast.error("Error in creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gray-50/70">
      <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Create an Account
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Sign up to access customer features and place orders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Full Name *
            </label>
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={(e) => handleChange(e, "name")}
                required
                placeholder="John Doe"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Email Address *
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={(e) => handleChange(e, "email")}
                required
                placeholder="user@example.com"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Select Gender
            </label>

            <div className="flex items-center gap-8">
              {/* Male */}
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="gender"
                  id="gender-male"
                  value="male"
                  checked={data.gender === "male"}
                  onChange={(event) => handleChange(event, "gender")}
                  className="h-5 w-5 cursor-pointer accent-blue-600"
                />
                <span className="text-sm text-gray-600">Male</span>
              </label>

              {/* Female */}
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  id="gender-female"
                  value="female"
                  checked={data.gender === "female"}
                  onChange={(event) => handleChange(event, "gender")}
                  className="h-5 w-5 cursor-pointer accent-blue-600"
                />
                <span className="text-sm text-gray-600">Female</span>
              </label>
            </div>
          </div>

          {/* about */}
          <textarea
            name="about"
            value={data.about}
            onChange={(e) => handleChange(e, "about")}
            placeholder="Enter About"
            rows={5}
            className="w-full p-3 border border-gray-300 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Password *
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={(e) => handleChange(e, "password")}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              ConfirmPassword *
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                name="confirmedPassword"
                value={data.confirmedPassword}
                onChange={(e) => handleChange(e, "confirmedPassword")}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-95 transition-all shadow-sm disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;

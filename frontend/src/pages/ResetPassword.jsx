import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { resendResetOtp, resetPassword } from "../services/user.service";
import { extractErrorMessage } from "../services/helper.service";

const OTP_EXPIRY = 5 * 60;

const ResetPassword = ({ otpLength = 6 }) => {
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const [otpFields, setOtpFields] = useState(new Array(otpLength).fill(""));
  const [otp, setOtp] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [expiryTime, setExpiryTime] = useState(null);

  useEffect(() => {
    if (!isEmailSent || !expiryTime) return;
    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((expiryTime - Date.now()) / 1000));
      setTimeRemaining(remaining);
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [isEmailSent, expiryTime]);

  useEffect(() => {
    if (isEmailSent && !isOtpSubmitted && timeRemaining > 0) {
      inputRefs.current[0]?.focus();
    }
  }, [isEmailSent, isOtpSubmitted, timeRemaining]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const startOtpTimer = () => {
    const expiry = Date.now() + OTP_EXPIRY * 1000;
    setExpiryTime(expiry);
    setTimeRemaining(OTP_EXPIRY);
  };

  const clearOtp = () => {
    setOtpFields(new Array(otpLength).fill(""));
    setOtp("");
  };

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");
    const updated = [...otpFields];
    updated[index] = value.slice(-1);
    setOtpFields(updated);
    if (value && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otpFields[index]) {
        const updated = [...otpFields];
        updated[index] = "";
        setOtpFields(updated);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, otpLength);
    if (!pasted) return;
    const updated = new Array(otpLength).fill("");
    pasted.split("").forEach((digit, index) => {
      updated[index] = digit;
    });
    setOtpFields(updated);
    inputRefs.current[Math.min(pasted.length, otpLength - 1)]?.focus();
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      toast.error("Please enter your email.");
      return;
    }

    setLoading(true);
    try {
      await resendResetOtp(normalizedEmail);
      setEmail(normalizedEmail);
      setIsEmailSent(true);
      setIsOtpSubmitted(false);
      clearOtp();
      startOtpTimer();
      toast.success("Password reset OTP sent successfully.");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Something went wrong while sending OTP."));
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    const enteredOtp = otpFields.join("");
    if (timeRemaining <= 0) {
      toast.error("OTP expired. Please resend a new OTP.");
      return;
    }
    if (enteredOtp.length !== otpLength) {
      toast.error(`Please enter all ${otpLength} digits of the OTP.`);
      return;
    }
    setOtp(enteredOtp);
    setIsOtpSubmitted(true);
  };

  const handleResend = async () => {
    if (!email || resending || timeRemaining > 0) return;
    setResending(true);
    try {
      await resendResetOtp(email);
      clearOtp();
      setIsOtpSubmitted(false);
      startOtpTimer();
      toast.success("A new OTP has been sent to your email.");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to resend OTP."));
    } finally {
      setResending(false);
    }
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    if (!newPassword.trim() || newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (!otp) {
      toast.error("Please enter your OTP first.");
      setIsOtpSubmitted(false);
      return;
    }
    if (Date.now() >= expiryTime) {
      toast.error("OTP expired. Please request a new OTP.");
      clearOtp();
      setIsOtpSubmitted(false);
      setTimeRemaining(0);
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email, otp, newPassword);
      toast.success("Password reset successfully.");
      navigate("/login");
    } catch (err) {
      toast.error(
        extractErrorMessage(err, "Password reset failed. Please check your OTP.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col items-center justify-center px-4 py-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm w-full max-w-md space-y-6">
        {!isEmailSent && (
          <form onSubmit={onSubmitEmail} className="space-y-4">
            <h2 className="text-2xl font-bold text-center text-slate-900">
              Reset Password
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 text-center">
              Enter your registered email to receive a password reset OTP.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 w-full hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset OTP"}
            </button>
          </form>
        )}

        {isEmailSent && !isOtpSubmitted && (
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-900">Enter Reset OTP</h2>
              <p className="text-slate-500 text-sm mt-1">
                Enter the {otpLength}-digit code sent to{" "}
                <span className="font-semibold text-slate-800">{email}</span>
              </p>
            </div>

            <div className="flex justify-center gap-2" onPaste={handlePaste}>
              {otpFields.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={value}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  disabled={loading || timeRemaining <= 0}
                  className="w-10 h-12 sm:w-12 text-center text-lg font-semibold border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleVerify}
              disabled={
                loading ||
                timeRemaining <= 0 ||
                otpFields.join("").length !== otpLength
              }
              className="bg-indigo-600 w-full hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>

            <div className="text-center text-sm text-slate-500">
              Didn&apos;t receive the code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resending || timeRemaining > 0}
                className="text-indigo-600 font-semibold hover:underline disabled:text-slate-400 disabled:no-underline disabled:cursor-not-allowed"
              >
                {resending
                  ? "Sending..."
                  : timeRemaining > 0
                    ? `Resend in ${minutes}:${String(seconds).padStart(2, "0")}`
                    : "Resend OTP"}
              </button>
            </div>

            <div className="text-center">
              <p className="text-slate-600 font-semibold text-sm">
                Time Remaining:{" "}
                <span
                  className={`font-bold ${
                    timeRemaining <= 30 ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {String(minutes).padStart(2, "0")}:
                  {String(seconds).padStart(2, "0")}
                </span>
              </p>
            </div>
          </div>
        )}

        {isOtpSubmitted && (
          <form onSubmit={onSubmitNewPassword} className="space-y-4">
            <h2 className="text-2xl font-bold text-center text-slate-900">
              Set New Password
            </h2>
            <p className="text-sm text-slate-500 text-center">
              Enter your new password (at least 6 characters).
            </p>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={6}
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <button
              type="submit"
              disabled={loading || timeRemaining <= 0}
              className="bg-indigo-600 w-full hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

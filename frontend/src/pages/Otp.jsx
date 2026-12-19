import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { sendOtp, verifyOtp } from "../services/user.service";
import { extractErrorMessage } from "../services/helper.service";

const OTP_LENGTH = 6;
const OTP_EXPIRY = 300;

const Otp = ({ otpLength = OTP_LENGTH }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = location.state?.email || "";

  const [email, setEmail] = useState(initialEmail);
  const [otpSent, setOtpSent] = useState(Boolean(initialEmail));

  const [otpFields, setOtpFields] = useState(
    () => new Array(otpLength).fill("")
  );

  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const [timeRemaining, setTimeRemaining] = useState(
    initialEmail ? OTP_EXPIRY : 0
  );

  const [expiryTime, setExpiryTime] = useState(
    () => initialEmail ? Date.now() + OTP_EXPIRY * 1000 : null
  );

  const inputRefs = useRef([]);

  // Start OTP timer
  const startOtpTimer = () => {
    setExpiryTime(Date.now() + OTP_EXPIRY * 1000);
    setTimeRemaining(OTP_EXPIRY);
  };

  // Update timer
  useEffect(() => {
    if (!otpSent || !expiryTime) return;

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((expiryTime - Date.now()) / 1000)
      );

      setTimeRemaining(remaining);
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [otpSent, expiryTime]);

  // Focus first input
  useEffect(() => {
    if (otpSent && !verifying && !resending) {
      inputRefs.current[0]?.focus();
    }
  }, [otpSent, verifying, resending]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  // Clear OTP
  const clearOtp = () => {
    setOtpFields(new Array(otpLength).fill(""));
  };

  // Handle OTP input
  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "").slice(-1);

    setOtpFields((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });

    if (value && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      if (otpFields[index]) {
        setOtpFields((prev) => {
          const updated = [...prev];
          updated[index] = "";
          return updated;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < otpLength - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Paste full OTP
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

    inputRefs.current[
      Math.min(pasted.length, otpLength - 1)
    ]?.focus();
  };

  // Send initial OTP
  const handleSendInitialOtp = async (e) => {
    e.preventDefault();

    const targetEmail = email.trim();

    if (!targetEmail) {
      toast.error("Please enter your email.");
      return;
    }

    setResending(true);

    try {
      await sendOtp(targetEmail);

      setEmail(targetEmail);
      setOtpSent(true);
      clearOtp();
      startOtpTimer();

      toast.success("OTP sent successfully!");
    } catch (err) {
      toast.error(
        extractErrorMessage(err, "Could not send OTP.")
      );
    } finally {
      setResending(false);
    }
  };

  // Verify OTP
  const submitOtp = async () => {
    if (!email.trim() || verifying || resending) return;

    const enteredOtp = otpFields.join("");

    if (!expiryTime || Date.now() >= expiryTime) {
      setTimeRemaining(0);
      toast.error("OTP expired. Please resend OTP.");
      return;
    }

    if (enteredOtp.length !== otpLength) {
      toast.error(`Enter all ${otpLength} digits.`);
      return;
    }

    setVerifying(true);

    try {
      await verifyOtp(email.trim(), enteredOtp);

      toast.success("Email verified successfully!");

      navigate("/login", { replace: true });
    } catch (err) {
      toast.error(
        extractErrorMessage(err, "Invalid or expired OTP.")
      );

      clearOtp();
    } finally {
      setVerifying(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (!email.trim() || resending || verifying) return;
    if (timeRemaining > 0) return;

    setResending(true);

    try {
      await sendOtp(email.trim());

      clearOtp();
      startOtpTimer();

      toast.success("New OTP sent successfully!");
    } catch (err) {
      toast.error(
        extractErrorMessage(err, "Could not resend OTP.")
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center px-4 py-8">

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm w-full max-w-md space-y-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Verify Email OTP
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            {otpSent ? (
              <>
                Enter the {otpLength}-digit code sent to{" "}
                <span className="font-semibold text-slate-800">
                  {email}
                </span>
              </>
            ) : (
              "Enter your registered email to receive OTP."
            )}
          </p>
        </div>

        {!otpSent ? (
          <form
            onSubmit={handleSendInitialOtp}
            className="space-y-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter registered email"
              className="w-full px-4 py-2.5 text-sm text-black bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <button
              type="submit"
              disabled={resending}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              {resending ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <>
            {/* OTP Inputs */}
            <div
              className="flex justify-center gap-2"
              onPaste={handlePaste}
            >
              {otpFields.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={
                    index === 0 ? "one-time-code" : "off"
                  }
                  maxLength={1}
                  value={value}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onFocus={(e) => e.target.select()}
                  disabled={
                    verifying ||
                    resending ||
                    timeRemaining <= 0
                  }
                  className="w-10 h-12 sm:w-12 text-center text-lg text-black bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              type="button"
              onClick={submitOtp}
              disabled={
                verifying ||
                resending ||
                timeRemaining <= 0 ||
                otpFields.join("").length !== otpLength
              }
              className="bg-indigo-600 w-full hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {verifying ? "Verifying..." : "Verify OTP"}
            </button>

            {/* Resend OTP */}
            <div className="text-center text-sm text-slate-500">
              Didn't receive the code?{" "}

              <button
                type="button"
                onClick={handleResend}
                disabled={
                  resending ||
                  verifying ||
                  timeRemaining > 0
                }
                className="text-indigo-600 font-semibold hover:underline disabled:text-slate-400 disabled:cursor-not-allowed"
              >
                {resending
                  ? "Sending..."
                  : timeRemaining > 0
                    ? `Resend in ${minutes}:${String(seconds).padStart(2, "0")}`
                    : "Resend OTP"}
              </button>
            </div>

            {/* Timer */}
            <div className="text-center">
              <p className="text-slate-600 font-semibold text-sm">
                Time Remaining:{" "}

                <span
                  className={`font-bold ${
                    timeRemaining <= 30
                      ? "text-rose-600"
                      : "text-emerald-600"
                  }`}
                >
                  {String(minutes).padStart(2, "0")}:
                  {String(seconds).padStart(2, "0")}
                </span>
              </p>

              {timeRemaining === 0 && (
                <p className="text-rose-600 text-xs font-semibold mt-2">
                  OTP expired. Please resend OTP.
                </p>
              )}
            </div>
          </>
        )}

        

      </div>
    </div>
  );
};

export default Otp;
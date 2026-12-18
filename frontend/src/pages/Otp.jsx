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
  const [otpFields, setOtpFields] = useState(new Array(otpLength).fill(""));
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(initialEmail ? OTP_EXPIRY : 0);
  const [expiryTime, setExpiryTime] = useState(
    initialEmail ? Date.now() + OTP_EXPIRY * 1000 : null
  );

  const inputRefs = useRef([]);

  const startOtpTimer = () => {
    const expiry = Date.now() + OTP_EXPIRY * 1000;
    setExpiryTime(expiry);
    setTimeRemaining(OTP_EXPIRY);
  };

  useEffect(() => {
    if (!otpSent || !expiryTime) return;

    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((expiryTime - Date.now()) / 1000));
      setTimeRemaining(remaining);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [otpSent, expiryTime]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const clearOtp = () => setOtpFields(new Array(otpLength).fill(""));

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

  const handleSendInitialOtp = async (e) => {
    e.preventDefault();
    const targetEmail = email.trim();
    if (!targetEmail) {
      toast.error("Please enter your email address.");
      return;
    }
    setResending(true);
    try {
      await sendOtp(targetEmail);
      setEmail(targetEmail);
      setOtpSent(true);
      clearOtp();
      startOtpTimer();
      toast.success("OTP sent to your email!");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not send OTP."));
    } finally {
      setResending(false);
    }
  };

  const submitOtp = async () => {
    if (!email.trim() || verifying || resending) return;
    const enteredOtp = otpFields.join("");

    if (!expiryTime || Date.now() >= expiryTime) {
      setTimeRemaining(0);
      toast.error("OTP has expired. Please resend a new OTP.");
      return;
    }
    if (enteredOtp.length !== otpLength) {
      toast.error(`Enter all ${otpLength} digits of the OTP.`);
      return;
    }

    setVerifying(true);
    try {
      await verifyOtp(email.trim(), enteredOtp);
      toast.success("Email verified successfully!");
      navigate("/login", { replace: true });
    } catch (err) {
      toast.error(extractErrorMessage(err, "Invalid or expired OTP"));
      clearOtp();
      inputRefs.current[0]?.focus();
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim() || resending || verifying || timeRemaining > 0) return;
    setResending(true);
    try {
      await sendOtp(email.trim());
      clearOtp();
      startOtpTimer();
      toast.success("A new OTP has been sent to your email.");
      inputRefs.current[0]?.focus();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not resend OTP."));
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm w-full max-w-md space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Verify Email OTP</h2>
          <p className="text-slate-500 text-sm mt-1">
            {otpSent ? (
              <>
                Enter the {otpLength}-digit code sent to{" "}
                <span className="font-semibold text-slate-800">{email}</span>
              </>
            ) : (
              "Enter your registered email to receive a verification OTP."
            )}
          </p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendInitialOtp} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter registered email"
              className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button
              type="submit"
              disabled={resending}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {resending ? "Sending OTP..." : "Send Verification OTP"}
            </button>
          </form>
        ) : (
          <>
            <div className="flex justify-center gap-2" onPaste={handlePaste}>
              {otpFields.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={value}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  disabled={verifying || resending || timeRemaining <= 0}
                  className="w-10 h-12 sm:w-12 text-center text-lg font-semibold border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={submitOtp}
              disabled={
                verifying ||
                resending ||
                timeRemaining <= 0 ||
                otpFields.join("").length !== otpLength
              }
              className="bg-indigo-600 w-full hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {verifying ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="text-center text-sm text-slate-500">
              Didn&apos;t receive the code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resending || verifying || timeRemaining > 0}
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
              {timeRemaining === 0 && (
                <p className="text-rose-600 text-xs font-semibold mt-2">
                  OTP expired. Please resend OTP.
                </p>
              )}
            </div>
          </>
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

export default Otp;

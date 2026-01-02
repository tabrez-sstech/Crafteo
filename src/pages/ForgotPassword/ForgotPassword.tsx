import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../stores/hooks";
import { makeApiCall } from "../../api-services/makeApiCall";
import { API_PATH } from "../../api-services/apiPath";
import Button from "../../base-components/Button/Button";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

// Define API response type
interface ApiResponse {
  status?: number;
  statusCode?: number;
  data?: any;
  message?: string;
  success?: boolean;
}

// Type for Redux action response
interface ActionResponse {
  payload?: ApiResponse;
  error?: any;
  meta?: any;
  type?: string;
}

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useAppDispatch();

  // Validate email
  const validateEmail = (): boolean => {
    if (!email) {
      setError("Email is required");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Email is invalid");
      return false;
    }
    setError("");
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail()) {
      return;
    }

    setLoading(true);

    try {
      const response = await dispatch(
        makeApiCall({
          method: "post",
          url: API_PATH.FORGOT_PASSWORD,
          data: { email },
        })
      ) as unknown as ActionResponse; // Type assertion

      // Check response status - handle different possible response structures
      const status = response.payload?.status || response.payload?.statusCode;
      const isSuccess = status === 200 || status === 201;

      if (isSuccess) {
        setEmailSent(true);
        toast.success("Password reset link sent to your email!");
      } else {
        toast.error(response.payload?.message || "Failed to send reset link. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend email
  const handleResend = async () => {
    setEmailSent(false);
    const submitEvent = { preventDefault: () => {} } as React.FormEvent;
    await handleSubmit(submitEvent);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-white to-secondary/10 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
        
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            {emailSent ? "Check Your Email" : "Forgot Password?"}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {emailSent
              ? "We've sent a password reset link to your email"
              : "No worries! We'll send you reset instructions"}
          </p>
        </div>

        {/* Form or Success Message */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {emailSent ? (
            // Success State
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-gray-700">
                  We've sent a password reset link to:
                </p>
                <p className="font-semibold text-gray-900">{email}</p>
              </div>

              <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 text-left">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Didn't receive the email?</span>
                  <br />
                  Check your spam folder or{" "}
                  <button
                    onClick={handleResend}
                    className="text-primary font-semibold hover:underline"
                  >
                    resend the link
                  </button>
                </p>
              </div>

              <div className="pt-4">
                <Link to="/login">
                  <Button variant="primary" fullWidth size="lg">
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back to Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            // Form State
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    className={`block w-full pl-10 pr-3 py-3 border ${
                      error ? "border-red-500" : "border-gray-300"
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors`}
                    placeholder="Enter your email"
                  />
                </div>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                loading={loading}
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>

              {/* Back to Login */}
              <div className="text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>

        {/* Additional Help */}
        {!emailSent && (
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Need help?{" "}
              <Link to="/contact" className="text-primary hover:underline">
                Contact Support
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
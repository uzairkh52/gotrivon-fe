import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";

import {
  setRegisterPopup,
  setSignupPopup,
} from "@/redux/slices/Auth/SignupSlice";
import ButtonLoading from "@/components/loadingArea/buttonLoading";
import { loginUser, setLoginPopup } from "@/redux/slices/Auth/LoginSlice";


const LoginPopup = ({ isChat }) => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isLoginPopup = useSelector((state) => state?.login?.LoginPopup);
  const isLoading = useSelector((state) => state.login.isLoading);
  const LoginError = useSelector((state) => state.login.LoginError);
  const currentUser = useSelector((state) => state.base?.currentUser);

  const isFormValid = email && password;

  console.log("LoginError", LoginError);
  
  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email: email, password }));
  };

  const handleClose = () => {
    if (!isChat || currentUser) {
      dispatch(setLoginPopup(false));
    }
  };

  const handleSignup = () => {
    dispatch(setLoginPopup(false));
    dispatch(setSignupPopup(true));
  };

  // Reset form when popup opens
  useEffect(() => {
    if (isLoginPopup) {
      setEmail("");
      setPassword("");
      setShowPassword(false);
    }
  }, [isLoginPopup]);

  if (!isLoginPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        {/* Close button */}
        {!isChat && !currentUser && (
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-gray-500 hover:text-black"
          >
            ✕
          </button>
        )}

        <h3 className="mb-4 text-center text-xl font-semibold">
          Welcome back!
        </h3>

        <form onSubmit={handleLogin} className="space-y-3">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
            {LoginError?.email && (
              <p className="mt-1 text-sm text-red-500">
                {LoginError.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {LoginError?.password && (
            <p className="text-sm text-red-500">{LoginError.password}</p>
          )}
          {LoginError?.other && (
  <div className="flex items-center gap-2 rounded-md border border-red-400 bg-red-100 px-4 py-2 text-red-700">
    {/* Optional icon */}
            <span className="material-symbols-rounded text-3xl group-hover:translate-x-0.5 transition-transform">
                    info
                  </span>
    <span className="text-sm font-medium">{LoginError.other}</span>
  </div>
)}


          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full rounded-lg bg-black py-2 font-medium text-white transition disabled:opacity-50"
          >
            {isLoading ? <ButtonLoading /> : "Continue"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-4 flex items-center gap-2">
          <div className="h-px flex-1 bg-gray-300" />
          <span className="text-sm text-gray-500">OR</span>
          <div className="h-px flex-1 bg-gray-300" />
        </div>

        {/* Footer Links */}
        <div className="space-y-2 text-center text-sm">
          <p>
            Forgot your password?{" "}
            <span className="cursor-pointer underline text-black">
              Reset link
            </span>
          </p>

          <p>
            Don’t have an account yet?{" "}
            <span
              onClick={handleSignup}
              className="cursor-pointer underline text-black"
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;

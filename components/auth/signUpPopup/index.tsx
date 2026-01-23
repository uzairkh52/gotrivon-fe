import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SignUpUser, setSignupPopup } from "@/redux/slices/Auth/SignupSlice";
import { setLoginPopup } from "@/redux/slices/Auth/LoginSlice";

const SignUpPopup = ({ isChat }) => {
  const dispatch = useDispatch();

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Error state
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const { SignupPopup, isLoading } = useSelector((state) => state.signup);
  const currentUser = useSelector((state) => state.base?.currentUser);

  // Reset form when popup opens
  useEffect(() => {
    if (SignupPopup) {
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setShowPassword(false);
      setFirstNameError("");
      setLastNameError("");
      setEmailError("");
      setPhoneError("");
      setPasswordError("");
    }
  }, [SignupPopup]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side validation
    let valid = true;

    if (!firstName.trim()) {
      setFirstNameError("First name is required");
      valid = false;
    } else setFirstNameError("");

    if (!lastName.trim()) {
      setLastNameError("Last name is required");
      valid = false;
    } else setLastNameError("");

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else setEmailError("");

    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      valid = false;
    } else setPhoneError("");

    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else setPasswordError("");

    if (!valid) return;

    // Dispatch signup
    dispatch(SignUpUser({
      fname: firstName,
      lname: lastName,
      email,
      phone,
      password,
    }));
  };

  if (!SignupPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        {/* Close */}
        {!isChat && !currentUser && (
          <button
            onClick={() => dispatch(setSignupPopup(false))}
            className="absolute right-4 top-4 text-gray-500 hover:text-black"
          >
            ✕
          </button>
        )}

        <h3 className="mb-4 text-center text-xl font-semibold">
          Create an account
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* First Name */}
          <input
            className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          {firstNameError && <p className="text-sm text-red-500">{firstNameError}</p>}

          {/* Last Name */}
          <input
            className="w-full rounded-lg border px-4 py-2"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          {lastNameError && <p className="text-sm text-red-500">{lastNameError}</p>}

          {/* Email */}
          <input
            type="email"
            className="w-full rounded-lg border px-4 py-2"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && <p className="text-sm text-red-500">{emailError}</p>}

          {/* Phone */}
          <input
            type="text"
            className="w-full rounded-lg border px-4 py-2"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {phoneError && <p className="text-sm text-red-500">{phoneError}</p>}

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full rounded-lg border px-4 py-2 pr-10"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-black py-2 font-medium text-white disabled:opacity-50"
          >
            {isLoading ? "Please wait..." : "Continue"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-4 flex items-center gap-2">
          <div className="h-px flex-1 bg-gray-300" />
          <span className="text-sm text-gray-500">OR</span>
          <div className="h-px flex-1 bg-gray-300" />
        </div>

        {/* Switch to Login */}
        <p className="text-center text-sm">
          Log in with{" "}
          <span
            onClick={() => {
              dispatch(setSignupPopup(false));
              dispatch(setLoginPopup(true));
            }}
            className="cursor-pointer font-medium text-black underline"
          >
            email
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUpPopup;

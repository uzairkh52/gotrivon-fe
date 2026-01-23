import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";

import styles from "@/styles/component/base/Header.module.scss"

import {
  setIsSignupUser,
  setisUserPopup,
} from "@/redux/slices/Auth/SignupSlice";

import {
  Logout,
  setLoginPopup,
  setLoginState,
  setLoginUser,
} from "@/redux/slices/Auth/LoginSlice";

import { setCurrentUser } from "@/redux/slices/baseSlice";

const HeaderUser = ({
  isSticky,
  IsActive,
  isMessage,
  MobileNavDrawer,
  formobileDrawer,
  forHader,
  isChat,
}) => {
  const dispatch = useDispatch();

  // Redux selectors
  const isSignupPopup = useSelector((state) => state.signup.SignupPopup);
  const isUserLogin = useSelector((state) => state?.login?.loginUser?.user);
  const currentUser = isUserLogin; // flat user object now

  console.log("isUserLogin44", currentUser);

  // Restore user from cookies on mount
  useEffect(() => {
    const cookieUserString = Cookies.get("set-user");
    const access_token = Cookies.get("access_token");
    const refresh_token = Cookies.get("refresh_token");

    if (!cookieUserString || !access_token) {
      Cookies.remove("set-user");
      Cookies.remove("access_token");
      // Cookies.remove("refresh_token");
      return;
    }

    const cookieUser = JSON.parse(cookieUserString);

    // Update Redux state
    dispatch(
      setIsSignupUser({
        user: cookieUser,
        access_token,
        refresh_token,
        status: 200,
      })
    );

    dispatch(
      setLoginUser({
        user: cookieUser,
        access_token,
        refresh_token,
        status: 200,
      })
    );

    dispatch(setLoginState(false));
  }, [dispatch]);

  // Sync current user to base slice
  useEffect(() => {
    if (currentUser) {
      dispatch(setCurrentUser(currentUser));
    }
  }, [currentUser, dispatch]);

  // Handlers
  const logoutHandle = () => dispatch(Logout());
  const openLoginPopup = () => dispatch(setLoginPopup(true));

  // Tailwind mobile detection
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  return (
    <>
      {(!isChat || !isMobile) && (
        <>
          {currentUser ? (
            // USER LOGGED IN
            <div
              className={ `${styles.item} relative ${formobileDrawer ? "w-full" : ""} group`}
            >
              <div
                className={`flex items-center gap-2 cursor-pointer ${
                  MobileNavDrawer ? "flex-col-reverse items-end" : "flex-row"
                }`}
              >
                {/* USER NAME */}
                <span className="text-sm font-bold">
                  {!isMessage || !isSticky || !IsActive ? (
                    <>
                      {currentUser?.fname?.charAt(0)?.toUpperCase()}.
                      <span className="capitalize">
                        {" "}
                        {currentUser?.lname || ""}
                      </span>
                    </>
                  ) : (
                    <>
                      {currentUser?.fname || ""} {currentUser?.lname || ""}
                    </>
                  )}
                </span>

                {/* AVATAR */}
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-300 text-sm font-bold text-white">
                  {currentUser?.fname?.charAt(0)?.toUpperCase()}
                </div>
              </div>

              {/* DROPDOWN */}
              <div className={`${styles.Dropdown} absolute right-0 mt-2 w-44 rounded-xl bg-white shadow-md opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-opacity duration-300`}>
                <div className="flex flex-col gap-2 p-3">
                  <div className="cursor-pointer flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded">
                    <i className="far fa-user-circle w-5"></i>
                    <span>Profile</span>
                  </div>

                  <div
                    onClick={logoutHandle}
                    className="cursor-pointer flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded"
                  >
                    <i className="fa fa-sign-out w-5"></i>
                    <span>Sign out</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // USER NOT LOGGED IN
            <div
              className={`flex cursor-pointer items-center gap-2`}
              onClick={openLoginPopup}
            >
              {formobileDrawer && (
                <img
                  src="/images/user-icon-darkgray.svg"
                  alt="User Icon"
                  className="h-6 w-6"
                />
              )}
              <span className="text-sm font-bold">Sign in</span>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default HeaderUser;

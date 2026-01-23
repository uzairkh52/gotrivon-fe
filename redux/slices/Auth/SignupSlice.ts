import { createSlice } from "@reduxjs/toolkit";
import api from "../../api";
import { API_ENDPOINTS } from "../../api/apiEndpoints";
import Cookies from "js-cookie";
import { loginUser, setLoginUser } from "./LoginSlice";
// import { setLoginPopup } from "./LoginSlice";

const initialState = {
  SignupUser: null,
  isLoading: false,
  error: null,
  firstNameError: "",
  lastNameError: "",
  phoneError: "",
  emailError: "",
  passwordError: "",
  SignupPopup: false,
  registerPopup: false,
  UserPopup: false,
};

const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {
    setisUserPopup: (state, action)=> {
      state.UserPopup = action.payload
    },
    setRegisterPopup: (state, action)=> {
      state.registerPopup = action.payload
    },
    setSignupPopup: (state, action)=> {
      
      state.SignupPopup = action.payload
    },
    setIsSignupUser: (state, action) => {    
      state.SignupUser = action.payload;
      state.firstNameError = "";
      state.lastNameError = "";
      state.emailError = "";
      state.passwordError = "";
    },
    setFirstNameError: (state, action) => {
      state.firstNameError = action.payload;
    },
    setLastNameError: (state, action) => {
      state.lastNameError = action.payload;
    },
    setPhoneError: (state, action) => {
      state.phoneError = action.payload;
    },
    
    setEmailError: (state, action) => {
      state.emailError = action.payload;
    },
    setPasswordError: (state, action) => {
      state.passwordError = action.payload;
    },
    logoutUser: (state) => {
      state.user = null; // Remove user from Redux
      Cookies.remove("set-user"); // Remove user cookie
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");

      window.location.reload(); // Refresh the page to reflect changes
    },
    setIstLoading: (state, action)=> {
      state.isLoading = action.payload;
    }
  },
});

// **Thunk for signing up a user**
export const SignUpUser = (params) => (dispatch) => {
  dispatch(setIstLoading(true));

  api.post(API_ENDPOINTS.AUTH.SIGNUP, params)
    .then((res) => {
      if (res.status === 201) {
        // Save user info in cookies (NO password ideally)
        Cookies.set("set-user", JSON.stringify({
          email: params.email,
          first_name: params.fname,
          last_name: params.lname,
          phone: params.phone,
        }), { expires: 7 });

        dispatch(setSignupPopup(false));

        // Optional: auto-login
        setTimeout(() => {
          dispatch(loginUser({ email: params.email, password: params.password }));
        }, 500);
      }
    })
    .catch((error) => {
      const errors = error?.response?.data?.errors || {};
      dispatch(setFirstNameError(errors.fname?.[0] || ""));
      dispatch(setLastNameError(errors.lname?.[0] || ""));
      dispatch(setEmailError(errors.email?.[0] || ""));
      dispatch(setPhoneError(errors.phone?.[0] || ""));
      dispatch(setPasswordError(errors.password?.[0] || ""));
    })
    .finally(() => {
      dispatch(setIstLoading(false));
    });
};


export const {
  setIsSignupUser,
  setFirstNameError,
  setLastNameError,
  setEmailError,
  setPasswordError,
  logoutUser,
  setIstLoading,
  setSignupPopup,
  setRegisterPopup,
  setisUserPopup,
  setPhoneError,
} = signupSlice.actions;

export default signupSlice.reducer;
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/redux/slices/CounterSlice";
import signupReducer from "./slices/Auth/SignupSlice" ;
import loginReducer from "./slices/Auth/LoginSlice";
import baseReducer from "./slices/baseSlice";
import travelReducer from "./slices/TravelSlice";


export const store = configureStore({
  reducer: {
    counter: counterReducer,
        signup :  signupReducer,
        login :  loginReducer,
        base: baseReducer,
        travel: travelReducer,
        // payment :  paymentReducer,
        // bagage: baggageReducer,
        // hotel: hotelReducer,

  },
});

// Infer the `RootState` and `AppDispatch` types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

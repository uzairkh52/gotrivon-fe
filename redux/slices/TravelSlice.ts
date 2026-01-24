import { createSlice } from "@reduxjs/toolkit";
import api from "../api";
import dayjs from "dayjs";
import { API_ENDPOINTS } from "../api/apiEndpoints";

const initialState = {
  loading: false,
  originOptions: null,
  originList: [],
  destinationOptions: null,
  loadingOrigin: false,
  loadingDestination: false,
  travelMessage: "",
  travelFormDrawer: false,
  origin: "",

  // destination
  destination: "",
  destinationOptions: null,
  destinationList: [],
  loadingDestination: false,
  // DOB New date states
  tripType: "oneway",
  departureDate: null,
  returnDate: null,
  travellers: {
    adults: 1,
    children: 0,
    infants: 0,
  },
  tripClass: "Economy",
  flightOffer: null,
  creatofferId: null,
  singleFlight: null,
  flightDetailDrawer: false,
};

const travelSlice = createSlice({
  name: "travel",
  initialState,
  reducers: {
    // DOB staer
    
    setFlightDetailDrawer: (state, action) => {
      state.flightDetailDrawer = action.payload;
    },
    setSingleFlight: (state, action) => {
      state.singleFlight = action.payload;
    },
    setCreatofferId: (state, action) => {
      state.creatofferId = action.payload;
    },
    setFlightOffer: (state, action) => {
      state.flightOffer = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTripClass: (state, action) => {
      state.tripClass = action.payload;
    },
    setTravellers: (state, action) => {
      state.travellers = action.payload;
    },
    setTripType: (state, action) => {
      state.tripType = action.payload;
    },
    setDepartureDate: (state, action) => {
      state.departureDate = action.payload;
    },
    setReturnDate: (state, action) => {
      state.returnDate = action.payload;
    },
    // DOB end
    setDestination: (state, action) => {
      state.destination = action.payload;
    },
    setDestinationOptions: (state, action) => {
      state.destinationOptions = action.payload;
    },
    setDestinationList: (state, action) => {
      state.destinationList = action.payload;
    },
    setLoadingDestination: (state, action) => {
      state.loadingDestination = action.payload;
    },
    // end destination
    setOriginList: (state, action) => {
      state.originList = action.payload;
    },
    setDestList: (state, action) => {
      state.destList = action.payload;
    },
    setTravelFormDrawer: (state, action) => {
      state.travelFormDrawer = action.payload;
    },
    setOrigin: (state, action) => {
      state.origin = action.payload;
    },
    setOriginOptions: (state, action) => {
      state.originOptions = action.payload;
    },
    setDestinationOptions: (state, action) => {
      state.destinationOptions = action.payload;
    },
    setLoadingOrigin: (state, action) => {
      state.loadingOrigin = action.payload;
    },
    setLoadingDestination: (state, action) => {
      state.loadingDestination = action.payload;
    },
    setTravelMessage: (state, action) => {
      state.travelMessage = action.payload;
    },
  },
});

// ===== THUNKS =====

// Fetch Origin airports
export const fetchAirports = (term, field) => async (dispatch) => {
  if (!term) return;

  if (field === "origin") dispatch(setLoadingOrigin(true));
  if (field === "destination") dispatch(setLoadingDestination(true));

  try {
    const res = await api.get(`${API_ENDPOINTS.FLIGHT.AIRPORTS}=${term}`);
    if (field === "origin") {
      dispatch(setOriginList(res.data || []));
    } else if (field === "destination") {
      dispatch(setDestinationList(res.data || []));
    }
  } catch (error) {
    console.error("Airport fetch error:", error?.response?.data?.messages);
  } finally {
    if (field === "origin") dispatch(setLoadingOrigin(false));
    if (field === "destination") dispatch(setLoadingDestination(false));
  }
};


// Fetch Destination airports
export const submitTravelForm = (formData, router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const {
      tripType,
      origin,
      destination,
      departureDate,
      returnDate,
      travellers,
      tripClass,
    } = formData;

    const { adults = 1, children = 0, childAges = [] } = travellers || {};

    const payload = {
      tripType,
      origin,
      destination,
      departureDate,
      returnDate: tripType === "roundtrip" ? returnDate : null,
      adults,
      children,
      childAges: childAges.join(","),
      cabin_class: tripClass,
    };

    const response = await api.post(
      `${API_ENDPOINTS.FLIGHT.OFFER_CREATE}`,
      payload
    );

    const searchId = response?.data?.offerRequest?.id;

    dispatch(setCreatofferId(searchId));
    dispatch(setFlightOffer(response?.data?.offerRequest));

    // Navigate to search page
    if (router && searchId) {
      router.push(`/search/${searchId}`);
    }

  } catch (error) {
    console.error("Error submitting travel form:", error?.response?.data?.error);
  } finally {
    dispatch(setLoading(false));
  }
};

// Fetch all offers and store the full offerRequest in Redux
export const fetchAllOffer = (searchId, sort) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    // Only append ?sort if sort is truthy
    const url = sort
      ? `${API_ENDPOINTS.FLIGHT.ALL_OFFER}${searchId}?sort=${sort}`
      : `${API_ENDPOINTS.FLIGHT.ALL_OFFER}${searchId}`;

    const res = await api.get(url);
    const offerRequest = res?.data?.offerRequest;

    if (offerRequest) {
      dispatch(setFlightOffer(offerRequest));
    }

  } catch (error) {
    console.error("Fetch all offers error:", error?.response?.data?.error);
  } finally {
    dispatch(setLoading(false));
  }
};






export const {
  setOriginOptions,
  setLoadingOrigin,
  setTravelMessage,
  setTravelFormDrawer,
  setOrigin,
  setOriginList,
  setDestList,
  setDestinationList,
  setDestinationOptions,
  setDestination,
  setLoadingDestination,
  setTripType,
  setDepartureDate,
  setReturnDate,
  setTravellers,
  setTripClass,
  setLoading,
  setFlightOffer,
  setCreatofferId,
  setSingleFlight,
  setFlightDetailDrawer
} = travelSlice.actions;

export default travelSlice.reducer;

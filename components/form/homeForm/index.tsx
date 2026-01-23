"use client";

import { useState } from "react";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";

import FromAndToFields from "./OriginField";
import DestinationField from "./DestinationField";
import TravelDateField from "./TravelDateField";
import Travellers from "./Travellers";

import styles from "@/styles/component/Home/Home.module.scss";
import { setTripType, submitTravelForm } from "@/redux/slices/TravelSlice";
import { useRouter } from "next/router";

const HomeForm = () => {
  const dispatch = useDispatch();
  const {
    origin,
    destination,
    travellers,
    tripClass,
    tripType,
    departureDate,
    returnDate,
  } = useSelector((state) => state.travel);

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Trip type change
  const handleTripType = (e) => {
    dispatch(setTripType(e.target.value));
  };

  // Search button handler
  const router = useRouter(); // initialize router

   const handleSearch = () => {
    let newErrors = {};
    if (!origin) newErrors.origin = "This field is required.";
    if (!destination) newErrors.destination = "This field is required.";
    if (!tripClass) newErrors.tripClass = "This field is required.";
    if (tripType === "oneway" && !departureDate) newErrors.date = "Please select a departure date.";
    if (tripType === "roundtrip" && (!departureDate || !returnDate))
      newErrors.date = "Please select departure and return dates.";
    if (!travellers?.adults || travellers.adults < 1) newErrors.travellers = "At least 1 adult required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    const searchData = {
      tripType,
      origin,
      destination,
      departureDate: departureDate ? dayjs(departureDate).format("YYYY-MM-DD") : null,
      returnDate: tripType === "roundtrip" && returnDate ? dayjs(returnDate).format("YYYY-MM-DD") : null,
      travellers,
      tripClass,
    };

    dispatch(submitTravelForm(searchData, router)); // pass router for navigation
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
      <div className="w-full max-w-4xl">
        {/* Glass Card */}
        <div
          className={`glassCard ${styles.glassCard} rounded-3xl p-1 shadow-2xl`}
        >
          {/* Tabs */}
          <div className="px-6 pt-6 pb-4">
            <div className="inline-flex gap-1 bg-white/10 backdrop-blur-md p-1.5 rounded-lg border border-white/10">
              {/* Active Tab */}
              <button className="flex items-center gap-2 basecolor1-bg text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md shadow-primary/30 transition-all">
                <span className="material-symbols-rounded text-lg">flight</span>
                <span className="hidden sm:inline">Flights</span>
              </button>

              {/* Inactive Tabs */}
              <button className="flex items-center gap-2 text-white/70 hover:text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/10">
                <span className="material-symbols-rounded text-lg">train</span>
                <span className="hidden sm:inline">Trains</span>
              </button>

              <button className="flex items-center gap-2 text-white/70 hover:text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/10">
                <span className="material-symbols-rounded text-lg">hotel</span>
                <span className="hidden sm:inline">Hotels</span>
              </button>

              <button className="flex items-center gap-2 text-white/70 hover:text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/10">
                <span className="material-symbols-rounded text-lg">
                  local_activity
                </span>
                <span className="hidden sm:inline">Activities</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="px-6 pb-6 pt-2 space-y-4">
            {/* Row 1: Trip type + origin/destination */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-0">
              <div className="formGroup md:col-span-2 relative">
                <select
                  value={tripType}
                  onChange={handleTripType}
                  className="formControl w-full bg-slate-800/50 border border-white/10 rounded-lg text-white text-sm py-4 px-4 appearance-none focus:ring-primary focus:border-primary"
                >
                  <option value="roundtrip">Round trip</option>
                  <option value="oneway">One way</option>
                  <option value="multicity">Multi-city</option>
                </select>
                <span className="material-symbols-rounded absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
                  expand_more
                </span>
              </div>

              <FromAndToFields field="origin" placeholder="From" errors={errors} />
              <FromAndToFields field="destination" placeholder="To" errors={errors} />
            </div>

            {/* Row 2: Dates + travellers + trip class + search */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center mb-0">
              <TravelDateField errors={errors} />

              <Travellers errors={errors} />

              <div className="formGroup md:col-span-3 relative">
                <select className="formControl w-full bg-slate-800/50 border border-white/10 rounded-lg text-white text-sm py-4 px-4 appearance-none focus:ring-primary focus:border-primary">
                  <option>Economy</option>
                  <option>Premium Economy</option>
                  <option>Business</option>
                  <option>First Class</option>
                </select>
                <span className="material-symbols-rounded absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
                  expand_more
                </span>
              </div>

              <div className="md:col-span-2 flex justify-end">
                <button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="w-14 h-14 basecolor1-bg text-white rounded-full flex items-center justify-center hover:bg-orange-600 transition-all hover:scale-105 shadow-lg shadow-primary/40 group"
                >
                  <span className="material-symbols-rounded text-3xl group-hover:translate-x-0.5 transition-transform">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Toggle */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-white font-semibold text-lg drop-shadow-md">
            Plan with Mylz AI
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-14 h-7 bg-white/20 rounded-full peer peer-checked:basecolor1-bg/80 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full backdrop-blur-md" />
          </label>
        </div>
      </div>
    </div>
  );
};

export default HomeForm;

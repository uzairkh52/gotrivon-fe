"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import dayjs from "dayjs";
import TravelDateRange from "./TravelDateRange";

const TravelDateField = ({ errors = {}, isDrawer = false }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);

  const { tripType, departureDate, returnDate } = useSelector(
    (state) => state.travel
  );

  const value =
    tripType === "oneway"
      ? departureDate
        ? dayjs(departureDate).format("DD MMM")
        : ""
      : departureDate && returnDate
      ? `${dayjs(departureDate).format("DD MMM")} - ${dayjs(returnDate).format(
          "DD MMM"
        )}`
      : "";

  // Close calendar if click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="formGroup md:col-span-4 relative" ref={calendarRef}>
      {/* Input */}
      <input
        type="text"
        readOnly
        value={value}
        placeholder="Travel dates"
        onClick={() => !isDrawer && setShowCalendar(!showCalendar)}
        className={`formControl w-full bg-slate-800/50 border border-white/10 rounded-lg
          text-white text-sm py-4 px-5 placeholder:text-white/40
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer
          ${errors?.date ? "border-red-500" : ""}
        `}
      />

      {/* Calendar Icon */}
      <span className="material-symbols-rounded absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
        calendar_month
      </span>

      {/* Error */}
      {errors?.date && (
        <p className="mt-1 text-xs text-red-500">{errors.date}</p>
      )}

      {/* Calendar */}
      {!isDrawer && showCalendar && (
        <div className="absolute top-full left-0 z-50 mt-2">
          <TravelDateRange onClose={() => setShowCalendar(false)} />
        </div>
      )}
    </div>
  );
};

export default TravelDateField;

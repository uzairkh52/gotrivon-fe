"use client";

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import dayjs from "dayjs";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { setDepartureDate, setReturnDate } from "@/redux/slices/TravelSlice";

const TravelDateRange = ({ onClose }) => {
  const dispatch = useDispatch();
  const { tripType, departureDate, returnDate } = useSelector(
    (state) => state.travel
  );

  const [tempRange, setTempRange] = useState({
    startDate: departureDate ? new Date(departureDate) : dayjs().toDate(),
    endDate: returnDate ? new Date(returnDate) : dayjs().toDate(),
    key: "selection",
  });

  useEffect(() => {
    setTempRange({
      startDate: departureDate ? new Date(departureDate) : dayjs().toDate(),
      endDate: returnDate ? new Date(returnDate) : dayjs().toDate(),
      key: "selection",
    });
  }, [departureDate, returnDate]);

  const handleDateChange = (item) => {
    let { startDate, endDate } = item.selection;

    if (tripType === "oneway") {
      endDate = startDate; // force same day
    }

    setTempRange({ ...item.selection, endDate });

    // Auto set for desktop
    dispatch(setDepartureDate(dayjs(startDate).format("YYYY-MM-DD")));
    if (tripType === "roundtrip") {
      dispatch(setReturnDate(dayjs(endDate).format("YYYY-MM-DD")));
    } else {
      dispatch(setReturnDate(null));
    }
  };

  const handleApply = () => {
    const { startDate, endDate } = tempRange;
    dispatch(setDepartureDate(dayjs(startDate).format("YYYY-MM-DD")));
    if (tripType === "roundtrip") {
      dispatch(setReturnDate(dayjs(endDate).format("YYYY-MM-DD")));
    } else {
      dispatch(setReturnDate(null));
    }
    if (onClose) onClose();
  };

  return (
    <div className="">
      
      <DateRange
        editableDateInputs
        moveRangeOnFirstSelection={false}
        ranges={[tempRange]}
        onChange={handleDateChange}
        rangeColors={["#1539CF"]}
        minDate={dayjs().toDate()}
        months={1}
        direction="vertical"
        showDateDisplay={false}
      />

      {/* Apply button for mobile / drawer view */}
      <div className="mt-3 flex justify-center">
        <button
          onClick={handleApply}
          disabled={!tempRange.startDate}
          className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default TravelDateRange;

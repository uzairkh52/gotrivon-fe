"use client";

import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { fetchAirports, setDestination, setDestinationOptions, setOrigin, setOriginOptions } from "@/redux/slices/TravelSlice";

const FromAndToFields = ({ field = "origin", placeholder = "From", errors = {} }) => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const isOrigin = field === "origin";

  const state = useSelector((s) => s.travel);
  const value = isOrigin ? state.origin : state.destination;
  const options = isOrigin ? state.originList : state.destinationList;
  const loading = isOrigin ? state.loadingOrigin : state.loadingDestination;
  const selectedOption = isOrigin ? state.originOptions : state.destinationOptions;

  const [open, setOpen] = useState(false);

  // Load from cookies
  useEffect(() => {
    const saved = Cookies.get(field);
    if (saved) {
      if (isOrigin) {
        dispatch(setOrigin(saved));
        dispatch(setOriginOptions({ iata_code: saved, name: saved }));
      } else {
        dispatch(setDestination(saved));
        dispatch(setDestinationOptions({ iata_code: saved, name: saved }));
      }
    }
  }, [dispatch, field, isOrigin]);

  const handleSearch = (val) => {
    if (val && val.length > 1) {
      dispatch(fetchAirports(val, field));
    }
  };

  const handleSelect = (option) => {
    if (isOrigin) {
      dispatch(setOriginOptions(option));
      dispatch(setOrigin(option?.iata_code || ""));
      Cookies.set("origin", option?.iata_code || "");
    } else {
      dispatch(setDestinationOptions(option));
      dispatch(setDestination(option?.iata_code || ""));
      Cookies.set("destination", option?.iata_code || "");
    }
    setOpen(false);
  };

  return (
    <div className="formGroup md:col-span-5 relative">

      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={value || ""}
        onChange={(e) => {
          const val = e.target.value;
          if (isOrigin) dispatch(setOrigin(val));
          else dispatch(setDestination(val));
          handleSearch(val);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        className="formControl w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}

      {/* Dropdown */}
      {open && options?.length > 0 && (
        <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-300 bg-white shadow-lg">
          {loading && <li className="p-2 text-sm text-gray-500">Loading...</li>}
          {options.map((opt, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(opt)}
              className="cursor-pointer px-4 py-2 hover:bg-blue-100"
            >
              {opt.name} - {opt.iata_code} {opt.is_city && "(City)"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FromAndToFields;
"use client";

import { setTravellers } from "@/redux/slices/TravelSlice";
import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function Travellers({ errors }) {
  const dispatch = useDispatch();
  const travellers = useSelector((state) => state.travel.travellers);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  console.log("travellers", travellers);
  

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Total travellers display
  const getDisplayText = () => {
    const { adults, children } = travellers;
    if (adults === 1 && children === 0) return "1 Adult";
    if (children === 0) return `${adults} Adults`;
    return `${adults} Adults, ${children} Child${children > 1 ? "ren" : ""}`;
  };

  const updateCount = (type, delta) => {
    const prev = travellers;
    const newValue =
      type === "adults" ? Math.max(1, prev[type] + delta) : Math.max(0, prev[type] + delta);
    dispatch(setTravellers({ ...prev, [type]: newValue }));
  };

  return (
    <div className="formGroup md:col-span-3 relative" ref={ref}>
      {/* Input / trigger */}
      <div
        className="formControl w-full bg-slate-800/50 border border-white/10 rounded-lg text-white text-sm py-4 px-4 cursor-pointer flex justify-between items-center"
        onClick={() => setOpen(!open)}
      >
        <span>{getDisplayText()}</span>
        <span className="material-symbols-rounded text-white/40">expand_more</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 mt-2 w-full rounded-lg bg-slate-900 border border-white/10 shadow-lg z-50 text-white p-3">
          {/* Adults */}
          <div className="flex justify-between items-center mb-3">
            <span>Adult (18+ years)</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateCount("adults", -1)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-lg"
              >
                -
              </button>
              <span>{travellers.adults}</span>
              <button
                onClick={() => updateCount("adults", 1)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="flex justify-between items-center mb-3">
            <span>Child (2-11 years)</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateCount("children", -1)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-lg"
              >
                -
              </button>
              <span>{travellers.children}</span>
              <button
                onClick={() => updateCount("children", 1)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Done button */}
          <button
            onClick={() => setOpen(false)}
            className="w-full mt-2 py-2 bg-primary rounded-lg text-sm font-medium hover:bg-primary/90"
          >
            Done
          </button>
        </div>
      )}

      {/* Validation error */}
      {/* {errors.travellers && (
        <p className="text-xs text-red-500 mt-1">{errors.travellers}</p>
      )} */}
    </div>
  );
}

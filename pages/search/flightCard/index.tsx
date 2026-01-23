import React from "react";
import { useDispatch } from "react-redux";
import {
  setFlightDetailDrawer,
  setSingleFlight,
} from "@/redux/slices/TravelSlice";

const FlightCard = ({ offer }) => {
  const dispatch = useDispatch();

  const slice = offer?.slices?.[0];
  const segment = slice?.segments?.[0];
  if (!slice || !segment) return null;

  const { origin, destination, duration, departing_at, arriving_at } = slice;
  const { marketing_carrier, passengers } = segment;

  const passengerCabin = passengers?.[0]?.cabin;

  const handleSeeDetail = () => {
    dispatch(setFlightDetailDrawer(true));
    dispatch(setSingleFlight(offer));
  };

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    console.log("departing_at", departing_at);
    
  return (
    <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 group hover:border-primary/50 transition-all duration-300">
              <div className="flex gap-4">
  
                <div className="flex-1 basis-1/4  p-2">
              
                    <div className="flex items-center gap-4 min-w-[100px]">
                    <div>
                        <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden">
                        {marketing_carrier?.logo_symbol_url ? (
                            <img
                            src={marketing_carrier.logo_symbol_url}
                            alt={marketing_carrier?.name}
                            className="w-10 h-10 object-contain"
                            />
                        ) : (
                            <span className="material-icons-outlined text-primary text-2xl">
                            flight
                            </span>
                        )}
                        </div>
                    </div>

                    <div>
                        <div className="font-bold ">
                        {marketing_carrier?.name || "Airline"}
                        </div>
                        <p className="text-xs text-slate-500">Airlines</p>

                        <span className="inline-block mt-2 px-2 py-0.5  text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] rounded font-medium">
                        Partially Refundable
                        </span>
                    </div>
                    </div>
                </div>

                
                <div className="flex items-center flex-1 basis-1/2 p-2">
                    <div className="grid grid-cols-3 gap-4 w-full items-center">
                    {/* Departure */}
                    <div className="text-center md:text-left">
                        <p className="text-[10px] font-bold">{formatTime(departing_at)}</p>
                        <p className="text-xs text-slate-500">
                        {origin?.name}, {origin?.city_name}
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="flex flex-col items-center justify-center px-4">
                        <span className="text-xs text-slate-400 font-medium mb-3 whitespace-nowrap">
                        {duration}
                        </span>

                        <div className="relative w-full h-px bg-slate-200 dark:bg-slate-700 flex justify-center whitespace-nowrap">
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white dark:bg-surface-dark rounded-full">
                            <span
                            className="material-icons-outlined text-slate-400 rotate-90"
                            style={{ fontSize: "15px", lineHeight: 0 }}
                            >
                            flight
                            </span>
                        </div>
                        </div>

                        <span className="text-[10px] text-slate-400 mt-3">
                        {slice.segments.length === 1
                            ? "Non Stop"
                            : `${slice.segments.length - 1} Stop`}
                        </span>
                    </div>

                    {/* Arrival */}
                    <div className="text-center md:text-right">
                        <p className="text-[10px] font-bold">{formatTime(arriving_at)}</p>
                        <p className="text-xs text-slate-500">
                        {destination?.name}, {destination?.city_name}
                        </p>
                    </div>
                    </div>
                </div>

                
                <div className="flex-1 basis-1/4 items-center  p-2">
                    
                    <div className="flex flex-col items-center md:items-end justify-between min-w-[100px]">
                    <div className="text-right mb-4">
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-[10px] rounded font-bold uppercase">
                        Cheapest
                        </span>
                    </div>

                    <div className="flex items-center flex-col gap-2 items-end">
                        <button
                        className="basecolor1 flex  gap-1  rounded-lg"
                        onClick={handleSeeDetail}
                        >
                        <span>See detail</span>
                        <span className="material-icons-round">keyboard_arrow_right</span>
                        </button>

                        <span className="text-[10px] font-bold">£{offer.total_amount}</span>
                    </div>
                    </div>
                </div>
            </div>
      
    </div>
  );
};

export default FlightCard;

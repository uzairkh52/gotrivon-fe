import React from "react";
import { useDispatch } from "react-redux";
import {
  setFlightDetailDrawer,
  setSingleFlight,
} from "@/redux/slices/TravelSlice";
import { formatTime } from "@/utils/utill";

const FlightCard = ({ offer }) => {
  const dispatch = useDispatch();

  const slice = offer?.slices?.[0];
  const segment = slice?.segments?.[0];
  if (!slice || !segment) return null;

  const { origin, destination, duration, segments } = slice;

  // get the first segment
  const firstSegment = segments?.[0];

  const { departing_at, arriving_at } = firstSegment || {};
  console.log("arriving_at_0", departing_at, arriving_at);

  const { marketing_carrier, passengers } = segment;

  const passengerCabin = passengers?.[0]?.cabin;

  const handleSeeDetail = () => {
    dispatch(setFlightDetailDrawer(true));
    dispatch(setSingleFlight(offer));
  };

  console.log("departing_at", departing_at);

  return (
    <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 group hover:border-primary/50 transition-all duration-300">
      <div className="flex gap-4">
        <div className="flex items-center flex-1 basis-1/5  p-2">
          <div className="flex items-center gap-4 min-w-[100px]">
            <div className="flex items-center gap-3 justify-center flex-col md:flex-column ">
              <div className="text-center w-14 h-12 flex items-center justify-center overflow-hidden">
                {marketing_carrier?.logo_symbol_url ? (
                  <img
                    src={marketing_carrier.logo_symbol_url}
                    alt={marketing_carrier?.name}
                    className="w-14 h-10 object-contain"
                  />
                ) : (
                  <span className="material-icons-outlined text-primary text-2xl">
                    flight
                  </span>
                )}
              </div>
              <div className="text-sm text-center  font-bold ">
                {marketing_carrier?.name || "Airline"}
              </div>

              {/* <span className="inline-block mt-2  py-0.5  text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] rounded font-medium">
                Partially Refundable
              </span> */}
            </div>

          </div>
        </div>

        <div className="flex items-center flex-1 basis-3/5 p-2">

          <div className="grid grid-cols-3 gap-4 w-full items-center">
            {/* Departure */}
            <div className="text-center md:text-left">
              <p className=" font-bold">{formatTime(departing_at)}</p>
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

              <span className="text-[10px] text-slate-400 mt-3 flex flex-wrap items-center gap-1">
                {slice.segments.length === 1 ? (
                  "Direct"
                ) : (
                  <>
                    <span className="text-red-500 font-semibold">
                      {slice.segments.length - 1} stop
                      {slice.segments.length - 1 > 1 ? "s" : ""}
                    </span>
                    {slice.segments.slice(0, -1).map((segment, index) => (
                      <span key={index}>
                        {" - "}
                        {segment.destination.iata_code}
                      </span>
                    ))}
                  </>
                )}
              </span>
            </div>

            {/* Arrival */}
            <div className="text-center md:text-right">
              <p className=" font-bold">{formatTime(arriving_at)}</p>
              <p className="text-xs text-slate-500">
                {destination?.name}, {destination?.city_name}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 basis-1/4 items-center  p-2">
          <div className="flex flex-col items-center md:items-end justify-between min-w-[100px]">
            {/* <div className="text-right mb-4">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-[10px] rounded font-bold uppercase">
                Cheapest
              </span>
            </div> */}

            <div className="flex items-center justify-center flex-col gap-2">
              <button
                className="basecolor1 flex  gap-1  rounded-lg link-wrap"
                onClick={handleSeeDetail}
              >
                <span>See detail</span>
                <span className="material-icons-round">
                  keyboard_arrow_right
                </span>
              </button>
              <button
                className="btn btn-lg-x btn-round btn btn-primary "
                onClick={handleSeeDetail}
              >
                <span>Select</span>
              </button>

              <span className=" text-center font-bold">
                £{offer.total_amount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;

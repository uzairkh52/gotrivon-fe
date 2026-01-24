import React from "react";
import { formatTime } from "@/utils/utill";

const FromandtoDetail = ({ singleFlight }) => {
  if (!singleFlight) return null;

  // Helper function to format departing dates from segments
  const formatSegmentDates = (slices) => {
    if (!slices?.length) return "";
    return slices
      .slice(0, 2)
      .map((slice) => {
        const firstSegment = slice.segments?.[0];
        if (!firstSegment?.departing_at) return "";
        return new Date(`${firstSegment.departing_at}Z`).toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "short",
          }
        );
      })
      .join(" - ");
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
      {/* Route Summary */}
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          {singleFlight?.slices?.[0]?.origin?.city_name} →{" "}
          {singleFlight?.slices?.[0]?.destination?.city_name}
        </h3>
        <p className="text-sm text-gray-500">
          {formatSegmentDates(singleFlight?.slices)}
        </p>
      </div>

      {/* Slices & Segments */}
      {singleFlight?.slices?.map((slice, sliceIndex) => (
        <div key={sliceIndex} className="space-y-4">
          {singleFlight.slices.length > 1 && (
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {sliceIndex === 0 ? "Outbound" : "Return"}
            </div>
          )}

          {slice.segments.map((segment, segIndex) => (
            <div
              key={segIndex}
              className="bg-gray-50 dark:bg-slate-800 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Times & Route */}
              <div className="flex justify-between items-center mb-3">
                {/* Departure */}
                <div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatTime(segment.departing_at, segment.origin.time_zone)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {segment.origin.iata_code} · {segment.origin.city_name}
                  </p>
                </div>

                {/* Flight Duration */}
                <div className="text-sm text-gray-400 font-medium">
                  {segment.duration.replace("PT", "").toLowerCase()}
                </div>

                {/* Arrival */}
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatTime(segment.arriving_at, segment.destination.time_zone)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {segment.destination.iata_code} · {segment.destination.city_name}
                  </p>
                </div>
              </div>

              {/* Airline Info */}
              <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 mb-2">
                <img
                  src={segment.marketing_carrier.logo_symbol_url}
                  alt={segment.marketing_carrier.name}
                  className="w-6 h-6 object-contain"
                />
                <span className="font-medium">
                  {segment.marketing_carrier.iata_code}-
                  {segment.marketing_carrier_flight_number} ·{" "}
                  {segment.marketing_carrier.name}
                </span>
              </div>

              {/* Aircraft & Layover */}
              <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                <p>{segment.aircraft?.name}</p>
                {segment.stop_duration && (
                  <span className="px-2 py-1 text-blue-600 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    {segment.stop_duration} layover
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}

      {/* Emissions */}
      {singleFlight?.total_emissions_kg && (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          🌱 Emissions estimate:{" "}
          <strong>{singleFlight.total_emissions_kg} kg CO₂e</strong>
        </div>
      )}
    </div>
  );
};

export default FromandtoDetail;

import { useDispatch, useSelector } from "react-redux";
import { setFlightDetailDrawer } from "@/redux/slices/TravelSlice";

const FlightDetailDrawer = () => {
  const dispatch = useDispatch();
  const { flightDetailDrawer, singleFlight } = useSelector(
    (state) => state.travel
  );
  console.log("singleFlight", singleFlight?.total_amount);
  

  const handleClose = () => {
    dispatch(setFlightDetailDrawer(false));
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          flightDetailDrawer
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
  className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[440px]
  bg-white shadow-2xl transform transition-transform duration-300
  flex flex-col
  ${flightDetailDrawer ? "translate-x-0" : "translate-x-full"}`}
>

        {/* Header */}
        <header className="flex items-center justify-between px-5 py-4 border-b">
          <button
            onClick={handleClose}
            className="text-sm text-blue-600 font-medium flex items-center gap-2"
          >
            ← Back
          </button>
          <h2 className="text-lg font-bold">Flight details</h2>
        </header>

        {/* Body */}
        <div className="h-[calc(100%-140px)] overflow-y-auto px-5 py-4 space-y-6">
          {/* Route Summary */}
          <div>
            <h3 className="text-base font-semibold">
              {singleFlight?.slices?.[0]?.origin?.city_name} →{" "}
              {singleFlight?.slices?.[0]?.destination?.city_name}
            </h3>
            <p className="text-sm text-gray-500">
              {singleFlight?.slices
                ?.map((s) =>
                  new Date(s.departing_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                  })
                )
                .join(" - ")}
            </p>
          </div>

          {/* Slices */}
          {singleFlight?.slices?.map((slice, sliceIndex) => (
            <div key={sliceIndex} className="space-y-4">
              {/* Slice Label */}
              {singleFlight.slices.length > 1 && (
                <div className="text-sm font-semibold text-gray-700">
                  {sliceIndex === 0 ? "Outbound" : "Return"}
                </div>
              )}

              {/* Segments */}
              {slice.segments.map((segment, segIndex) => (
                <div
                  key={segIndex}
                  className="border rounded-xl p-4 space-y-3"
                >
                  {/* Times */}
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-lg font-semibold">
                        {new Date(segment.departing_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        {segment.origin.iata_code} ·{" "}
                        {segment.origin.city_name}
                      </p>
                    </div>

                    <div className="text-sm text-gray-500">
                      {segment.duration}
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-semibold">
                        {new Date(segment.arriving_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        {segment.destination.iata_code} ·{" "}
                        {segment.destination.city_name}
                      </p>
                    </div>
                  </div>

                  {/* Airline */}
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <img
                      src={segment.marketing_carrier.logo_symbol_url}
                      alt=""
                      className="w-6 h-6 object-contain"
                    />
                    <span>
                      {segment.marketing_carrier.iata_code}-
                      {segment.marketing_carrier_flight_number} ·{" "}
                      {segment.marketing_carrier.name}
                    </span>
                  </div>

                  {/* Aircraft */}
                  <p className="text-xs text-gray-500">
                    {segment.aircraft?.name}
                  </p>

                  {/* Layover */}
                  {segment.stop_duration && (
                    <div className="text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                      {segment.stop_duration} layover in{" "}
                      {segment.origin.city_name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}

          {/* Emissions */}
          {singleFlight?.total_emissions_kg && (
            <div className="text-sm text-gray-600 flex items-center gap-2">
              🌱 Emissions estimate:{" "}
              <strong>{singleFlight.total_emissions_kg} kg CO₂e</strong>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="border-t px-5 py-4 bg-white">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500">Total price </div>
              <div className="text-xl font-bold text-gray-900">
                {singleFlight?.total_currency}{" "}
                {Math.round(singleFlight?.total_amount)}
              </div>
              {singleFlight?.passengers?.length > 1 && (
                <p className="text-xs text-gray-500">
                  {singleFlight?.total_amount} per
                  passenger
                </p>
              )}
            </div>

            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
            >
              Select flight
            </button>
          </div>
        </footer>
      </aside>
    </>
  );
};

export default FlightDetailDrawer;

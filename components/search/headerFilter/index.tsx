import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";


const HeaderFilter = () => {
  const router = useRouter();
  const { query } = router;
  const dispatch = useDispatch();

  // Redux offers
  const offers = useSelector((state) => state?.travel?.flightOffer);
  
  

  // Local controlled states
  const [tripTypeState, setTripTypeState] = useState("round-trip");
  const [travelClassState, setTravelClassState] = useState("economy");
  const [fromState, setFromState] = useState("");
  const [toState, setToState] = useState("");
  const [datesState, setDatesState] = useState("");
  const [travelersState, setTravelersState] = useState("");

  console.log("tripTypeState", tripTypeState);
  
  // Initialize state from query or Redux offers
  useEffect(() => {
  if (!offers?.offers?.length) return;

  const offer = offers.offers[0];

  // Trip type
  const type = offer.slices.length > 1 ? "round-trip" : "one-way";
  setTripTypeState(type);
  
  // From / To
  const origin = offer.slices[0].segments[0].origin.iata_code;
  const destination = offer.slices[0].segments[0].destination.iata_code;
  setFromState(origin);
  setToState(destination);
  
  // Dates
  const departDate =
    offer.slices[0].segments[0].departing_at.split("T")[0];

  const returnDate =
    offer.slices.length > 1
      ? offer.slices[1].segments[0].departing_at.split("T")[0]
      : "";

  const dateStr = returnDate
    ? `${departDate} - ${returnDate}`
    : departDate;

  setDatesState(dateStr);
  

  // Travelers
  const travelerCount = offer.passengers.length.toString();
  setTravelersState(travelerCount);
  

  // Travel class
  const cls =
    offer.slices[0].segments[0].passengers?.[0]?.cabin_class || "economy";

  setTravelClassState(cls);
  
}, [offers, dispatch]);


  // Handle search button
  const handleSearch = () => {
    router.push({
      pathname: "/search-results",
      query: {
        trip: tripTypeState,
        travelClass: travelClassState,
        from: fromState,
        to: toState,
        dates: datesState,
        travelers: travelersState,
      },
    });
  };

  return (
    <section>
      <div className="container mx-auto px-4">
        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8">
          
          {/* Trip Type & Travel Class */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-6">
              {["round-trip", "one-way", "multi-city"].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="trip"
                    value={type}
                    checked={tripTypeState === type}
                    onChange={() => {
                      setTripTypeState(type);
                      dispatch(setTripType(type));
                    }}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium">
                    {type.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </span>
                </label>
              ))}
            </div>

            <div className="flex gap-2 ml-auto">
              {["economy", "business", "first"].map((cls) => (
                <button
                  key={cls}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    travelClassState === cls
                      ? "bg-primary text-white"
                      : "border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                  onClick={() => {
                    setTravelClassState(cls);
                    dispatch(setTravelClass(cls));
                  }}
                >
                  {cls.charAt(0).toUpperCase() + cls.slice(1)} Class
                </button>
              ))}
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-2 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                flight_takeoff
              </span>
              <input
                type="text"
                placeholder="From"
                value={fromState}
                onChange={(e) => {
                  setFromState(e.target.value);
                  dispatch(setFrom(e.target.value));
                }}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="md:col-span-2 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                flight_land
              </span>
              <input
                type="text"
                placeholder="To"
                value={toState}
                onChange={(e) => {
                  setToState(e.target.value);
                  dispatch(setTo(e.target.value));
                }}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="md:col-span-4 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                calendar_today
              </span>
              <input
                type="text"
                placeholder="Departing - Returning"
                value={datesState}
                onChange={(e) => {
                  setDatesState(e.target.value);
                  dispatch(setDates(e.target.value));
                }}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="md:col-span-2 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                person_outline
              </span>
              <input
                type="text"
                placeholder="Travelers"
                value={travelersState}
                onChange={(e) => {
                  setTravelersState(e.target.value);
                  dispatch(setTravelers(e.target.value));
                }}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <button
                onClick={handleSearch}
                className="btn btn-primary btn-border btn-lg-x btn-round btn-rounded"
              >
                  Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeaderFilter;

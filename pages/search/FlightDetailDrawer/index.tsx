import { useDispatch, useSelector } from "react-redux";
import { setFlightDetailDrawer } from "@/redux/slices/TravelSlice";
import FlightDetailBody from "./FlightDetailBody";
import styles from "@/styles/component/drawer/drawer.module.scss";
import FromAndToFields from "@/components/form/homeForm/OriginField";
import FromandtoDetail from "./fromandtoDetail";
import FlightDetailFooter from "./FlightDetailFooter";

const FlightDetailDrawer = () => {
  const dispatch = useDispatch();
  const { flightDetailDrawer, singleFlight } = useSelector(
    (state) => state.travel
  );

  const handleClose = () => {
    dispatch(setFlightDetailDrawer(false));
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          flightDetailDrawer ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[480px] bg-white dark:bg-surface-dark shadow-2xl transform transition-transform duration-300 flex flex-col
        ${flightDetailDrawer ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <header
          className={`${styles.drawerHeader} flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-700`}
        >
          <button
            onClick={handleClose}
            className="flex items-center gap-1 link-wrap basecolor1"
          >
            <span className="material-icons text-base">arrow_back</span>
            Back
          </button>
          <h5 className="font-semibold text-gray-900 dark:text-white">
            Flight Details
          </h5>
        </header>

        {/* Body */}
        <FromandtoDetail singleFlight={singleFlight} />

        {/* Footer */}
        <FlightDetailFooter singleFlight={singleFlight} />
      </aside>  
    </>
  );
};

export default FlightDetailDrawer;
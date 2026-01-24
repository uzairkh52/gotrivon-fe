import React from "react";

const FlightDetailFooter = ({ singleFlight }) => {
  if (!singleFlight) return null;

  const totalAmount = Math.round(singleFlight?.total_amount);
  const currency = singleFlight?.total_currency;

  const perPassenger =
    singleFlight?.passengers?.length > 1
      ? `${singleFlight.total_amount} per passenger`
      : null;

  return (
    <footer className="border-t  px-6 py-4 bg-white border-b border-gray-100 dark:border-slate-700">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Total Price
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {currency} {totalAmount}
          </div>
          {perPassenger && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {perPassenger}
            </p>
          )}
        </div>

        <button className="btn btn-lg-x btn-primary btn-round">
          Select Flight
        </button>
      </div>
    </footer>
  );
};

export default FlightDetailFooter;

import { useEffect, useState } from "react";

const parseDuration = (durationStr) => {
  const match = durationStr?.match(/PT(\d+)H(\d+)M/);
  if (!match) return 0;
  return parseInt(match[1]) * 60 + parseInt(match[2]);
};

const FlightTabTypes = ({ offers = [], activeTab, onTabChange }) => {
  const [tabOffers, setTabOffers] = useState({
    recommended: [],
    fastest: [],
    cheapest: [],
  });

  // Sort offers per tab locally
  useEffect(() => {
    const recommended = [...offers].sort((a, b) => {
      const scoreA = a.total_amount + a.slices.reduce((sum, s) => sum + parseDuration(s.duration), 0) / 60;
      const scoreB = b.total_amount + b.slices.reduce((sum, s) => sum + parseDuration(s.duration), 0) / 60;
      return scoreA - scoreB;
    });

    const fastest = [...offers].sort(
      (a, b) => a.slices.reduce((sum, s) => sum + parseDuration(s.duration), 0) -
                b.slices.reduce((sum, s) => sum + parseDuration(s.duration), 0)
    );

    const cheapest = [...offers].sort((a, b) => a.total_amount - b.total_amount);

    setTabOffers({ recommended, fastest, cheapest });
  }, [offers]);

  const firstOffer = tabOffers[activeTab]?.[0] || {};
  const totalAmount = firstOffer.total_amount ? `$${firstOffer.total_amount}` : "--";
  const totalDuration = firstOffer.slices
    ? firstOffer.slices.reduce((sum, s) => sum + parseDuration(s.duration), 0)
    : 0;
  const hours = Math.floor(totalDuration / 60);
  const minutes = totalDuration % 60;

  return (
    <div className="flex bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6 overflow-hidden">
      {["recommended", "fastest", "cheapest"].map((tab) => (
        <button
          key={tab}
          className={`flex-1 p-5 border-b-4 ${
            activeTab === tab
              ? "border-primary bg-primary/5"
              : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
          } transition-colors`}
          onClick={() => onTabChange(tab)}
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className={`material-icons-outlined ${activeTab === tab ? "text-primary" : "text-slate-400"}`}>
              {tab === "recommended" ? "thumb_up" : tab === "fastest" ? "bolt" : "attach_money"}
            </span>
            <span className="font-bold">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
          </div>
          <p className="text-xs text-slate-500">{activeTab === tab ? `${totalAmount} - ${hours}h ${minutes}m` : "--"}</p>
        </button>
      ))}
    </div>
  );
};

export default FlightTabTypes;

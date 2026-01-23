const FlightTabTypes = () => {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="font-semibold text-slate-500">30 of 100 Result</p>
      </div>
      <div className="flex bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6 overflow-hidden">
        <button className="flex-1 p-5 border-b-4 border-primary bg-primary/5">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="material-icons-outlined text-primary">
              thumb_up
            </span>
            <span className="font-bold">Recommended</span>
          </div>
          <p className="text-xs text-slate-500">$500 - 10h 20m</p>
        </button>
        <button className="flex-1 p-5 border-b-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="material-icons-outlined text-slate-400">bolt</span>
            <span className="font-bold">Fastest</span>
          </div>
          <p className="text-xs text-slate-500">$500 - 10h 20m</p>
        </button>
        <button className="flex-1 p-5 border-b-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="material-icons-outlined text-slate-400">
              attach_money
            </span>
            <span className="font-bold">Cheapest</span>
          </div>
          <p className="text-xs text-slate-500">$500 - 10h 20m</p>
        </button>
      </div>
    </>
  );
};

export default FlightTabTypes;

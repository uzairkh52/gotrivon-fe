const HeaderFilter = () => {
  return (
    <>
      <section>
        <div className="container mx-auto px-4">
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    className="text-primary focus:ring-primary"
                    name="trip"
                    type="radio"
                  />
                  <span className="text-sm font-medium">Round-Trip</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    checked=""
                    className="text-primary focus:ring-primary"
                    name="trip"
                    type="radio"
                  />
                  <span className="text-sm font-medium">One-Way</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    className="text-primary focus:ring-primary"
                    name="trip"
                    type="radio"
                  />
                  <span className="text-sm font-medium">Multi-City</span>
                </label>
              </div>
              <div className="flex gap-2 ml-auto">
                <button className="px-4 py-1.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  Economy
                </button>
                <button className="px-4 py-1.5 rounded-lg text-sm font-medium bg-primary text-white">
                  Business Class
                </button>
                <button className="px-4 py-1.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  First Class
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-3 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                  flight_takeoff
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="From"
                  type="text"
                />
              </div>
              <div className="md:col-span-3 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                  flight_land
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="To"
                  type="text"
                />
                <button className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-700 p-1 rounded-full border border-slate-200 dark:border-slate-600 shadow-sm z-10">
                  <span className="material-icons-outlined text-primary text-sm">
                    sync
                  </span>
                </button>
              </div>
              <div className="md:col-span-3 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                  calendar_today
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Departing - Returning"
                  type="text"
                />
              </div>
              <div className="md:col-span-2 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-icons-outlined text-xl">
                  person_outline
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Travelers"
                  type="text"
                />
              </div>
              <div className="md:col-span-1">
                <button className="w-full h-full bg-primary hover:bg-orange-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 transition-all">
                  <span className="material-icons-outlined">search</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeaderFilter;

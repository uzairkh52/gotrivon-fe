const SidebarFilter = () => {
    return (
        <>
        <aside className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xl font-bold darkgray">Filter By</div>
                <button className="basecolor1 text-sm font-medium">
                  Reset
                </button>
              </div>
              <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-bold mb-4">Stop</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">
                        Direct (23)
                      </span>
                    </div>
                    <span className="text-sm font-medium">$110</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">
                        1 Stop (4)
                      </span>
                    </div>
                    <span className="text-sm font-medium">$324</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">
                        2+ Stops (2)
                      </span>
                    </div>
                    <span className="text-sm font-medium">$349</span>
                  </label>
                </div>
              </div>
              <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Airlines</h3>
                  <span className="material-icons-outlined text-slate-400">
                    expand_less
                  </span>
                </div>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2 no-scrollbar">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Singapore Airlines
                      </span>
                    </div>
                    <span className="text-xs font-medium">$110</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Qatar Airways
                      </span>
                    </div>
                    <span className="text-xs font-medium">$324</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Emirates
                      </span>
                    </div>
                    <span className="text-xs font-medium">$349</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        ANA All Nippon
                      </span>
                    </div>
                    <span className="text-xs font-medium">$110</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        className="rounded text-primary focus:ring-primary"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Cathay Pacific
                      </span>
                    </div>
                    <span className="text-xs font-medium">$324</span>
                  </label>
                </div>
              </div>
              <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Price</h3>
                  <span className="material-icons-outlined text-slate-400">
                    expand_less
                  </span>
                </div>
                <div className="flex items-end gap-0.5 h-12 mb-4">
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2"></div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-4"></div>
                  <div className="w-full bg-primary/40 h-8"></div>
                  <div className="w-full bg-primary/60 h-10"></div>
                  <div className="w-full bg-primary h-12"></div>
                  <div className="w-full bg-primary/80 h-9"></div>
                  <div className="w-full bg-primary/30 h-6"></div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-3"></div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2"></div>
                </div>
                <div className="relative w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mb-4">
                  <div className="absolute left-1/4 right-1/4 h-full bg-primary rounded-full"></div>
                  <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-sm"></div>
                  <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-sm"></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>$175</span>
                  <span>$4175</span>
                </div>
              </div>
              <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="py-4 first:pt-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">Duration</h3>
                    <span className="material-icons-outlined text-slate-400 text-lg">
                      expand_less
                    </span>
                  </div>
                </div>
                <div className="py-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">Baggage Allowance</h3>
                    <span className="material-icons-outlined text-slate-400 text-lg">
                      expand_less
                    </span>
                  </div>
                </div>
                <div className="py-4 last:pb-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">Arrival Airports</h3>
                    <span className="material-icons-outlined text-slate-400 text-lg">
                      expand_less
                    </span>
                  </div>
                </div>
              </div>
            </aside>
        </>
    );
}

export default SidebarFilter;
const HomeSection3 = () => {
    return (
        <>
        <section className="py-20 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 dark:opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">
                Adaptive AI
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-6">
                Smarter with every trip.
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
                The more you use Mylz, the smarter it gets - learning your
                preferences, saving your time, and tailoring each journey to
                your style. An AI that adapts to you - not the other way around.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-primary">
                    <span className="material-icons-round">history_edu</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Travel style remembered
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Prefer late departures? Hate early flights? Mylz learns
                      your habits.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-primary">
                    <span className="material-icons-round">memory</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Prompt memory
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Repeat that Rome trip from last spring? Just ask - your
                      past prompts are saved.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-primary">
                    <span className="material-icons-round">bolt</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Faster booking every time
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Mylz remembers your behavior and gets you through to
                      booking in seconds.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-8 ring-white dark:ring-slate-800">
                <img
                  alt="Traveller looking at landscape"
                  className="w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_DiMedoW9tbmmsKtQ1WqOhmkatG41zQBzDMqj2SUmespuCWuTT-UhyDp4nk071n7-vA9T1CCvHmZ3-MxbXCz8WfrvkjXjbuK1_vDW2FmFvHnKgP6TyHa3hw6YascFggRIdGWwpQmQ8zD8UNgUD7XRKTOoMXAq17bi__7sU7L0eSsATMv3ffW0gJQ8mdD1LfIS2laBa0GDg1TRuCnp3nITEQU5rcwACnkNsSBEiofs-1LQl5XqbBGJyBjqPWmMfPiuw_1TENgzdFm9"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-blue-900/40 mix-blend-overlay"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 animate-pulse hidden md:block">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <p className="text-xs font-medium dark:text-white">
                    AI Analyzing 340 routes...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
    );
}

export default HomeSection3;
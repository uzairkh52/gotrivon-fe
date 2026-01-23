const HomeSection2 = () => {
    return (
        <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Plan less. Go further.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              No more endless tabs, hidden fees, or confusing options. Just tell
              Mylz your trip idea and get the smartest routes instantly.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background-light dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-700 group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-blue-600 dark:text-blue-400">
                <span className="material-icons-round text-3xl">
                  chat_bubble_outline
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Chat your trip
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Forget filters and forms. Type your plan like "weekend in Porto"
                and Mylz gets to work immediately.
              </p>
            </div>
            <div className="bg-background-light dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-700 group">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors text-purple-600 dark:text-purple-400">
                <span className="material-icons-round text-3xl">psychology</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Get smart options
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Mylz compares flights, trains, and more to build the best travel
                routes in seconds, not hours.
              </p>
            </div>
            <div className="bg-background-light dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-700 group">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors text-emerald-600 dark:text-emerald-400">
                <span className="material-icons-round text-3xl">touch_app</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                Book it in one tap
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                See something you like? Book instantly at real prices with no
                markups or redirects.
              </p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-full">
              <span className="material-icons-round text-emerald-500 text-base">
                check_circle
              </span>
              No markups. No redirects. Book at the real price.
            </span>
          </div>
        </div>
      </section>
    );
}

export default HomeSection2;
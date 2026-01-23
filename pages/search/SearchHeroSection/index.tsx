const SearchHeroSection = () => {
    return (
        <>
        <section className="w-full">
            <div className="relative group">
                <div
                    className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-300 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200">
                </div>
                <div
                    className="relative flex items-center bg-surface-light dark:bg-surface-dark rounded-2xl shadow-soft p-2 pr-4 ring-1 ring-gray-900/5 dark:ring-white/10">
                    <div className="h-10 w-10 flex items-center justify-center text-primary ml-2">
                        <span className="material-icons-round text-2xl">search</span>
                    </div>
                    <input
                        className="w-full bg-transparent border-0 focus:ring-0 text-text-light dark:text-text-dark placeholder-text-muted-light dark:placeholder-text-muted-dark text-lg py-3"
                        placeholder="I want to go Karachi to London one adult 20 Feb oneway economy" type="text"
                        value="I want to go Karachi to London one adult 20 Feb oneway economy" />
                    <button
                        className="bg-primary hover:bg-primary-dark text-white p-3 rounded-xl transition-transform hover:scale-105 shadow-lg shadow-primary/30">
                        <span className="material-icons-round">arrow_forward</span>
                    </button>
                </div>
            </div>
            <div className="mt-4 flex gap-4 animate-fade-in-up">
                <div
                    className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-red-400 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs shadow-md">
                    AI
                </div>
                <div
                    className="bg-white dark:bg-surface-dark p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 dark:border-gray-700 max-w-2xl text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
                    <p>I've found some great flights for your trip from Karachi to London. Here are the best options for
                        February 20th. Prices start from £241.</p>
                </div>
            </div>
        </section>
            </>
    );
}

export default SearchHeroSection;
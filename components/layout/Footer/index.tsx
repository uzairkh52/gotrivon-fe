const Footer = () => {
  return (
    <>
      <footer className="bg-background-light dark:bg-slate-950 pt-16 pb-8 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
            <span className="font-display font-bold text-3xl text-primary tracking-tight">
              mylz
            </span>
            <div className="flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400">
              <a className="hover:text-primary transition-colors" href="#">
                2025 Milesfactory
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Terms &amp; Conditions
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Privacy
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Sanctions Compliance
              </a>
            </div>
            <div className="flex gap-4">
              <a
                className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">X</span>
              </a>
              <a
                className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">In</span>
              </a>
              <a
                className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                href="#"
              >
                <span className="font-bold text-sm">Ig</span>
              </a>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-xs text-slate-400 dark:text-slate-500 text-center md:text-left">
            <p className="mb-2">
              Mylz uses AI to find the cheapest flights, trains, stays, and
              local experiences. Bundle together for even more savings.
            </p>
            <p>
              🍪 We do not like cookies and take privacy compliance very
              seriously. That's why we are not using any cookies that are not
              essential to the functioning of the website.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

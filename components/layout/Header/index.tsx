import React from "react";
import HeaderUser from "./HeaderUser";
import LoginPopup from "@/components/auth/loginPopup";
import SignUpPopup from "@/components/auth/signUpPopup";
import styles from "@/styles/component/base/Header.module.scss"

export default function Header() {
  return (
    <>
      <nav className={`${styles.Header}  z-50 transition-all duration-300 backdrop-blur-md bg-white/70 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="font-display font-bold text-3xl text-primary tracking-tight">
                mylz
              </span>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                Contact support
              </a>
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                Share Mylz
              </a>
              <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>
              <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 cursor-pointer hover:text-primary transition-colors">
                <span className="text-xs font-bold">£</span>
                <span className="material-icons-round text-base">expand_more</span>
              </div>
              <HeaderUser />
              <a
                className="bg-primary hover:bg-cyan-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-cyan-500/30 text-sm"
                href="#"
              >
                Book a trip
              </a>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden flex items-center">
              <button className="text-slate-600 dark:text-slate-200">
                <span className="material-icons-round text-3xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <LoginPopup />
      <SignUpPopup />
    </>
  );
}

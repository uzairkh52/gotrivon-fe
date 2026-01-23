import { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";

import { fetchAllOffer, setCreatofferId } from "@/redux/slices/TravelSlice";
import FlightCard from "./flightCard";
import SearchHeroSection from "./SearchHeroSection";
import Header from "@/components/layout/Header";
import FlightDetailDrawer from "./SeeDetailDrawer";
import styles from "@/styles/component/search/search.module.scss";

import SidebarFilter from "@/components/search/sidebarFilter";
import FlightTabTypes from "@/components/search/FlightTabTypes";
import HeaderFilter from "@/components/search/headerFilter";

const SearchPage = () => {
  const router = useRouter();
  const { searchId } = router.query; // ✅ URL is source of truth

  const dispatch = useDispatch();
  const { flightOffer, loading } = useSelector((state) => state.travel);

  console.log("Search ID from URL:", searchId);

  useEffect(() => {
    if (searchId) {
      dispatch(fetchAllOffer(searchId)); // ✅ ALWAYS fetch by URL param
      dispatch(setCreatofferId(searchId));
    }
  }, [searchId, dispatch]);

  if (loading) {
    return <div className="text-white p-6">Loading offers...</div>;
  }

  if (!flightOffer?.offers?.length) {
    return <div className="text-white p-6">No offers found</div>;
  }

  return (
    <>
      <Header />
      <main className={`${styles.bodyMain} lightgray-bg`}>
        <HeaderFilter />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <SidebarFilter />
            <div className="lg:col-span-3">
              <FlightTabTypes />
              <div className="space-y-4">
                {flightOffer.offers.map((offer) => (
                  <>
                  <FlightCard key={offer.id} offer={offer} />
                  </>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-16 bg-primary rounded-[40px] overflow-hidden relative min-h-[400px] flex items-center">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -ml-32 -mb-32"></div>
            </div>
            <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-12 px-8 md:px-20 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
                  Don't Miss a <br /> Great Deal
                </h2>
                <p className="text-white/80 text-lg mb-10 max-w-md">
                  Stay one step ahead. Find the best value travel with the
                  latest deals, tips &amp; news.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    className="flex-1 bg-white/20 border-white/30 text-white placeholder:text-white/60 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                    placeholder="Email Address"
                    type="email"
                  />
                  <button className="bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-orange-50 transition-colors shadow-xl">
                    Subscribe
                  </button>
                </div>
              </div>
              <div className="hidden md:flex justify-end relative">
                <img
                  alt="Modern commercial aircraft"
                  className="rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdyotz0WxdgN04GY8cumdQqG5OPyOhMCoM0J9m_rGFiKdCmF1ywPe6N1N0yvbDzPSw5trwE8R-shxa0B-G3e6NuoDt0PyGgSA0AyaNXeJJ946CvK-kbAL3ZsYJ0enTicGLZGglS7Zw5vPgqGZjPB8G1d1Y9X0RHXoPx40b8Tlt1s1tBn601g2_9D7sU8QOWuLBtI8ME7CclCvpUXFNdwPAMBR7rpQVAoT6fv6qGHxjo8v0jbij9mT3qIVMYchsno1-hM8B4C-RvX3H"
                />
                <div className="absolute -bottom-8 -left-8 bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="material-icons-outlined text-primary">
                        notifications_active
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Alert Enabled
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Best price for London found!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <FlightDetailDrawer />
    </>
  );
};

export default SearchPage;

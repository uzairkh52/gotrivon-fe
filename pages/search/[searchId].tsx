import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";

import { fetchAllOffer, setCreatofferId } from "@/redux/slices/TravelSlice";
import FlightCard from "./flightCard";
import Header from "@/components/layout/Header";
import FlightDetailDrawer from "./FlightDetailDrawer";
import styles from "@/styles/component/search/search.module.scss";

import SidebarFilter from "@/components/search/sidebarFilter";
import FlightTabTypes from "@/components/search/FlightTabTypes";
import HeaderFilter from "@/components/search/headerFilter";

const SearchPage = () => {
  const router = useRouter();
  const { searchId } = router.query;
  const dispatch = useDispatch();

  const { flightOffer, loading: pageLoading } = useSelector((state) => state.travel);

  const [activeTab, setActiveTab] = useState("recommended");
  const [tabLoading, setTabLoading] = useState(false);

  // Initial load
  useEffect(() => {
    if (searchId) {
      setTabLoading(true);
      dispatch(fetchAllOffer(searchId, activeTab)).finally(() => setTabLoading(false));
      dispatch(setCreatofferId(searchId));
    }
  }, [searchId, dispatch]);

  // Handle tab change
  const handleTabChange = async (tab) => {
    setActiveTab(tab);
    setTabLoading(true);
    if (flightOffer?.id) {
      await dispatch(fetchAllOffer(flightOffer.id, tab));
    }
    setTabLoading(false);
  };

  if (pageLoading && !flightOffer) return <div className="text-white p-6">Loading page...</div>;
  if (!flightOffer?.offers?.length) return <div className="text-white p-6">No offers found</div>;

  return (
    <>
      <Header />
      <main className={`${styles.bodyMain} lightgray-bg`}>
        <HeaderFilter />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <SidebarFilter />
            <div className="lg:col-span-3">
              <FlightTabTypes
                offers={flightOffer?.offers || []}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                tabLoading={tabLoading} // pass loading to highlight
              />

              <div className="space-y-4">
                {tabLoading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="w-16 h-16 border-4  border-b-primary  border-r-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  flightOffer.offers.map((offer) => (
                    <FlightCard key={offer.id} offer={offer} />
                  ))
                )}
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

// pages/index.tsx
import HomeForm from "@/components/form/homeForm";
import HomeHeroSection from "@/components/home/homeHeroSection";
import HomeSection2 from "@/components/home/homeSection2";
import HomeSection3 from "@/components/home/homeSection3";
import HomeSection4 from "@/components/home/homeSection4";
import HomeSection5 from "@/components/home/homeSection5";
import HomeSection6 from "@/components/home/homeSection6";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { decrement, increment } from "@/redux/slices/CounterSlice";
import { RootState } from "@/redux/store";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";

export default function Home() {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <HomeHeroSection />

      <HomeSection2/>
      <HomeSection3 />
      <HomeSection5 />
      <HomeSection6 />
      <Footer />
    </>
  );
}

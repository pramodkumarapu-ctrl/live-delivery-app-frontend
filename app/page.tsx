import { Feature } from "framer-motion";
import HeroSection from "./components/hero/hero-section";
import CategoriesSection from "./components/home/categories-section";
import Navbar from "./components/navbar/navbar";

import PopularProducts from "./components/home/popular-products";
import OfferBanner from "./components/home/offerbanner";
import PremiumBanner from "./components/home/premium-banner";
import ReviewsSection from "./components/home/reviews-section";
import Footer from "./components/home/footer";
import FeaturedStores from "./components/home/featured-stores";
import DashboardPage from "./dashboard/page";



export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection/>
      <CategoriesSection/>
      <FeaturedStores/>
      <PopularProducts/>
      <OfferBanner/>
      <PremiumBanner/>
      <ReviewsSection/>
  
      <Footer/>


      
    </>
  );
}
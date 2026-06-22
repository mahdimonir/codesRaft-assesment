import React from "react";
import HeaderSlider from "@/components/HeaderSlider";
import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedProduct from "@/components/FeaturedProduct";
import HomeProducts from "@/components/HomeProducts";
import SpecialOffers from "@/components/SpecialOffers";
import WhyChooseUs from "@/components/WhyChooseUs";
import CustomerReviews from "@/components/CustomerReviews";
import NewsLetter from "@/components/NewsLetter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32 bg-slate-50/30 pb-16">
        <HeaderSlider />
        <FeaturedCategories />
        <FeaturedProduct />
        <HomeProducts />
        <SpecialOffers />
        <WhyChooseUs />
        <CustomerReviews />
        <NewsLetter />
      </div>
      <Footer />
    </>
  );
};

export default Home;

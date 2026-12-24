import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection/>
          <RightSection/>
          
         <LeftSection/>
          <RightSection />  
          <LeftSection/>
          
          <p className="text-center mt-5">Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>

      <Universe />
    </>
  );
}

export default ProductsPage;

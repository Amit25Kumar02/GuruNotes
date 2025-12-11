import Image from "next/image";
import { ArrowRight, Users, Download } from "lucide-react";

import mobileLeft from "../../../public/assets/hero/mobile-left.png";
import mobileRight from "../../../public/assets/hero/mobile-right.png";
import circleLeft from "../../../public/assets/hero/Ellipse 4.png";
import circleRight from "../../../public/assets/hero/Ellipse 5.png";

export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-br from-white via-[#EFF6FF4D] to-[#FFF7ED33] pt-20 pb-24">
      {/* 1. CONTAINER: Use standard max-width for better Tailwind optimization. 
         Restricting to 1200px at lg and then expanding at xl is the correct approach. */}
      <div className="max-w-7xl xl:max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* 2. GRID: Maintain minimal gap at lg for compact look, increase at xl */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-8 xl:gap-16"> 

          {/* LEFT SECTION (TEXT) */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Badge (Cleaned up class list) */}
            <span className="inline-flex items-center gap-2 bg-[#F3E8FF] text-[#5B00A6] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#5B00A6] rounded-full"></span>
              Study Notes App for Indian Students
            </span>

            {/* Title & Subtext wrapper */}
            <div className="lg:max-w-lg lg:mx-0 mx-auto"> 
              {/* 3. TITLE: Consistent, standard scaling. Text-4xl for mobile, increasing at md, lg, xl. */}
              <h1 className="
                text-4xl 
                md:text-4xl 
                lg:text-4xl 
                xl:text-[48px] 
                font-bold leading-tight text-[#1A1A1A] mb-6
              ">
                Get Exam-Ready <br />
                with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B00A6] to-[#863FFF]">
                  Expert-Curated
                </span>
                <br /> Notes
              </h1>

              {/* Subtext (standard scaling) */}
              <p className="text-[#4A5565] text-lg lg:text-xl mb-8">
                Browse, purchase, and download high-quality study notes — all in one app.
                Study smarter, not harder.
              </p>
            </div>


            {/* 4. CTA Buttons: Simplified classes for consistent behavior */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a className="
                  bg-[#5B00A6] hover:bg-[#4A0080] text-[#FFFFFF] font-semibold 
                  px-6 md:px-8 lg:px-4 xl:px-8 py-4 
                  rounded-full flex items-center justify-center gap-3 shadow-lg 
                  text-base lg:text-[14px]
              ">
                <Download size={20} />
                Download on Google Play
              </a>

              <a className="
                  border-2 border-[#5B00A6] text-[#5B00A6] hover:bg-[#F3E8FF] 
                  px-6 md:px-8 lg:px-6 xl:px-8 py-4 
                  rounded-full flex items-center justify-center gap-2 font-semibold 
                  text-base lg:text-[14px]
              ">
                Browse Notes <ArrowRight size={20} />
              </a>
            </div>

            {/* Trusted */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[#4A5565]">
              <Users className="text-[#F97316]" size={22} />
              <p className="text-base lg:text-lg font-medium">Trusted by 5L+ students across India</p>
            </div>
          </div>

          {/* RIGHT SECTION (PHONES) */}
          <div className="relative flex justify-center order-1 lg:order-2">

            {/* 5. CIRCLES: Ensured they hide on small mobile and scaled their position for lg/xl */}
            <Image
              src={circleLeft}
              alt="circle-left"
              className="absolute hidden md:block top-16 md:top-30 lg:top-30 xl:top-28 md:left-38 lg:left-2 xl:left-4 w-[200px] md:w-[260px] lg:w-[260px] xl:w-[300px] opacity-90 -z-10"
            />

            <Image
              src={circleRight}
              alt="circle-right"
              className="absolute hidden md:block md:bottom-20 lg:bottom-14 xl:bottom-12 md:right-44 lg:right-8 xl:right-12 w-[120px] md:w-[160px] lg:w-[160px] xl:w-[160px] opacity-90 -z-10"
            />

            {/* 6. PHONES WRAPPER: Fixed height/width for better container control */}
            <div className="relative w-[350px] sm:w-[400px] md:w-[480px] lg:w-[520px] xl:w-[560px] h-[450px] sm:h-[500px] md:h-[580px] lg:h-[600px] xl:h-[620px]">

              {/* Back Phone */}
              <Image
                src={mobileLeft}
                alt="left-phone"
                className="
                  absolute 
                  left-[10%] 
                  sm:left-[15%] 
                  md:left-[18%]
                  lg:left-[12%] 
                  xl:left-[8%]
                  top-[10%] 
                  w-[140px] 
                  sm:w-[190px] 
                  md:w-[200px] 
                  lg:w-[220px] 
                  xl:w-[240px] 
                  rounded-3xl 
                  shadow-2xl 
                  z-10
                "
              />

              {/* Front Phone */}
              <Image
                src={mobileRight}
                alt="right-phone"
                className="
                  absolute 
                  right-[10%] 
                  sm:right-[15%]
                  md:right-[18%]
                  lg:right-[12%]
                  xl:right-[8%]
                  top-[4%] 
                  w-[165px] 
                  sm:w-[200px] 
                  md:w-[230px] 
                  lg:w-[260px] 
                  xl:w-[280px] 
                  rounded-3xl 
                  shadow-2xl 
                  z-20
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
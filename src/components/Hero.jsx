import React from "react";
import heroImage from "../assets/heroImage.png";

const Hero = () => {
  return (
    <section className="max-w-360 mx-auto px-4 md:px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-primary/5 px-4 xl:px-12 py-8 rounded-xl items-center gap-4">
        <div className="flex flex-col justify-center text-left gap-4 ">
          <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold leading-tight">
            Build Your <br /> Professional CV Effortlessly <br /> with
            <span className="text-primary"> CareerSnap</span>
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-gray-400 ">
            Create a stunning CV in minutes with our easy-to-use template
            builder.
          </p>

          <div>
            <button className="px-2 py-2 md:px-3 md:py-3 lg:px-4 lg:py-2 rounded-md text-sm md:text-xl text-white animate-gradient">
              Create Your CV
            </button>
          </div>
        </div>

        <div>
          <img src={heroImage} alt="Hero Image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

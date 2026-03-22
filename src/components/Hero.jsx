import React from "react";

// Data
import { heroLogos } from "../constant/data";

// Icons
import { RiPlayFill } from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

const Hero = () => {
  return (
    <section>
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <div className="mt-12 md:mt-20 text-center">
          <div className="relative max-w-max mx-auto pt-8 pl-8">
            <motion.span
              variants={variants.fadeInUp}
              className="absolute top-0 left-0"
            >
              <img
                src="/images/shape-1.png"
                alt="title shape"
                width={39}
                height={43}
              />
            </motion.span>

            <motion.div
              variants={variants.fadeInUp}
              className="flex items-center bg-white-99 border border-white-95 rounded-lg p-4 md:p-8 justify-center gap-2.5 max-w-max mx-auto flex-wrap text-center"
            >
              <span>
                <img
                  src="/images/shape-2.png"
                  alt="title shape"
                  width={48}
                  height={48}
                />
              </span>

              <h1 className="text-2xl md:text-4xl">
                <span className="text-orange-50">Unlock</span> Your Creative
                Potential
              </h1>
            </motion.div>
          </div>

          <motion.p
            variants={variants.fadeInUp}
            className="text-2xl font-medium mt-4 md:text-3xl"
          >
            with Online Design and Development Courses.
          </motion.p>
          <motion.p variants={variants.fadeInUp} className="mt-4">
            Learn from Industry Experts and Enhance Your Skills.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
            <motion.button
              variants={variants.fadeInUp}
              className="primary-btn max-sm:w-3/4"
            >
              Explore Courses
            </motion.button>
            <motion.button
              variants={variants.fadeInUp}
              className="secondary-btn max-sm:w-3/4"
            >
              View Pricing
            </motion.button>
          </div>

          <motion.div
            variants={variants.fadeIn}
            className="mt-8 lg:mt-24 relative overflow-hidden"
          >
            <div className="marquee-track flex items-center w-max mx-auto">
              {heroLogos.map((logo) => (
                <div key={logo.id} className="px-8 md:px-14 py-5">
                  <img
                    src={logo.img}
                    alt="logo"
                    width={logo.width}
                    height={28}
                  />
                </div>
              ))}
            </div>

            <div className="absolute top-0 left-0 bg-linear-to-r from-white-97 via-white-97/80 to-transparent w-24 h-full z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 bg-linear-to-l from-white-97 via-white-97/80 to-transparent w-24 h-full z-10 pointer-events-none" />
          </motion.div>
        </div>
        <motion.figure
          variants={variants.fadeIn}
          className="relative rounded-xl overflow-hidden mt-10 md:mt-14 lg:mt-18 max-w-230 w-full h-125 mx-auto"
        >
          <img
            src="/images/hero-banner.png"
            alt="hero-banner"
            width={940}
            height={500}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20 z-10" />

          <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
            <span className="flex bg-white h-16 w-16 items-center justify-center rounded-full play-btn">
              <RiPlayFill size={30} />
            </span>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default Hero;

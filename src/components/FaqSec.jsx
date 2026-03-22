// Hooks
import React, { useState } from "react";

// Components
import Title from "./Title";

// Data
import { faqItems } from "../constant/data";

// Icons
import { RiAddLine } from "@remixicon/react";

// Motion
import { motion } from "motion/react";
import * as variants from "../motion/animation.js";

const FaqSec = () => {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="section pb-20 lg:pb-40">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <div className="grid gap-10 p-5 lg:grid-cols-[0.7fr_1fr] items-start bg-white rounded-lg md:p-10">
          <Title
            title="Frequently Asked Questions"
            text="Still you have any questions? Contact our Team via support@skillpath.com"
            link="See All FAQ’s"
          />

          <div className="border border-white-95 grid p-6">
            {faqItems.map((item) => (
              <motion.div
                variants={variants.fadeInUp}
                key={item.id}
                className="space-y-3.5"
              >
                <div className="flex justify-between items-center gap-12 border-b border-b-white-95 pb-3 md:px-5">
                  <h4 className="text-lg sm:text-xl">{item.title}</h4>
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-10 h-10 bg-orange-75 flex items-center justify-center aspect-square rounded-lg hover:bg-orange-75/80 transition-colors"
                  >
                    <RiAddLine
                      size={30}
                      className={`transition-all ${openId === item.id ? "rotate-45" : ""}`}
                    />
                  </button>
                </div>
                <div
                  className={`max-h-0 overflow-y-hidden transition-all duration-300 ${openId === item.id ? "max-h-50" : ""}`}
                >
                  <p className="px-5 pb-3">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FaqSec;

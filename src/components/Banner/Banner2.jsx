import React from "react";
import BannerPng from "../../assets/fruit-plate2.png";
import { motion } from "framer-motion";
import { FadeUp } from "../../utility/animation";

const Banner2 = () => {
  return (
    <>
      <section className="">
        <div className="container py-14 md:py-24 grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0">
          {/* ______ Brand Info ______ */}
          <div className="flex flex-col justify-center">
            <div className="text-center md:text-left space-y-6 lg:max-w-[400px]">
              <motion.h1
                variants={FadeUp(0.5)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-3xl lg:text-6xl font-bold uppercase"
              >
                Online Fruit Store
              </motion.h1>
              <motion.p
                variants={FadeUp(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Recusandae iusto minima ad ut id eos accusantium aut, aperiam
                quis incidunt!
              </motion.p>
              <motion.p
                variants={FadeUp(0.9)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Recusandae iusto minima ad ut id eos accusantium aut, aperiam
                quis incidunt!
              </motion.p>
              <motion.button
                variants={FadeUp(1.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="btn"
              >
                Download the App
              </motion.button>
            </div>
          </div>
          {/* ______ Banner Image ______ */}
          <div className="flex justify-center items-center">
            <motion.img
              initial={{ opacity: 0, x: 200, rotate: 75 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              src={BannerPng}
              alt="Hero Image"
              className="w-[350px] max-w-[500px] h-full object-cover drop-shadow"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner2;

"use client";

import Image from "next/image";
import { Pacifico } from "next/font/google";
import { motion } from "framer-motion";
import { FaCoffee, FaMugHot } from "react-icons/fa";
import { GiCoffeeCup } from "react-icons/gi";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const features = [
  { title: "Premium Coffee", icon: <FaCoffee />},
  { title: "Hot Coffee", icon: <FaMugHot /> },
  { title: "Cold Coffee", icon: <GiCoffeeCup />}
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-16 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/coffee_bg.jpg')",
      }}
    >
      <div className="absolute inset-0 " />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              type: "spring",
              stiffness: 80,
            }}
            viewport={{
              once: false,
              amount: 0.4,
            }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 35,
                ease: "linear",
              }}
            >
              <Image
                src="/coffee.png"
                alt="Coffee"
                width={450}
                height={450}
                className="w-[430px] drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 80,
            }}
          >
            <h2
              className={`${pacifico.className} text-3xl md:text-4xl text-black`}
            >
              Premium Blend Coffee
            </h2>

            <p className="mt-4 text-gray-600 text-[15px] leading-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio.
            </p>

            <div className="grid grid-cols-2 gap-10 mt-10">
              {/* Features */}
<div className="space-y-6">
  {features.map((item, index) => (
    <motion.div
      key={item.title}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        x: 8,
        scale: 1.03,
      }}
      viewport={{ once: false }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
      }}
      className="flex items-center gap-4 cursor-pointer"
    >
      <div
        className={`text-2xl p-3 rounded-full ${
          index === 0
            ? "bg-red-100"
            : index === 1
            ? "bg-orange-100"
            : "bg-yellow-100"
        }`}
      >
        {item.icon}
      </div>

      <span className="text-[16px] font-medium">
        {item.title}
      </span>
    </motion.div>
  ))}
</div>

              {/* Tea Lover */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{
                  duration: 0.8,
                  type: "spring",
                  stiffness: 80,
                  delay: 0.3,
                }}
                className="border-l-4 border-[#b98d85] pl-6"
              >
                <h3 className={`${pacifico.className} text-3xl text-black`}>
                  Tea Lover
                </h3>

                <p className="mt-4 text-gray-600 text-[14px] leading-6">
                  Much like writing code, brewing the perfect cup of tea
                  requires patience, precision, and a dash of passion to create a
                  comforting blend of flavors.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
"use client";

import Image from "next/image";
import { Pacifico } from "next/font/google";
import { motion } from "framer-motion";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const coffees = [
  {
    title: "Espresso",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, magni.",
  },
  {
    title: "Americano",
    desc: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit.",
  },
  {
    title: "Cappuccino",
    desc: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
          className={`${pacifico.className} text-center text-3xl md:text-4xl text-gray-800 mb-20`}
        >
          Best Coffee For You
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20 lg:gap-28 place-items-center">
          {coffees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 90, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
            >
                <div className="group relative w-full max-w-[300px] rounded-2xl bg-white shadow-xl hover:bg-[#8a4b38] transition-all duration-300">
              <div className="h-[120px] flex justify-center">
                <Image
                  src="/coffee2.png"
                  alt={item.title}
                  width={190}
                  height={190}
                  className="-translate-y-14 w-[190px] h-[190px] object-contain group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                />
              </div>

              <div className="px-6 pb-6 text-center">
                <h3 className="text-2xl font-bold text-black group-hover:text-white transition">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-600 group-hover:text-white/90 line-clamp-2">
                  {item.desc}
                </p>
              </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { FaQuoteRight } from "react-icons/fa";
import { Pacifico } from "next/font/google";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const reviews = [
  {
    name: "Dipankar Kumar",
    image: "/rev1.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
  },
  {
    name: "Satya Narayan",
    image: "/rev2.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
  },
  {
    name: "Dilshad",
    image: "/rev3.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
  },
  {
    name: "Sabir ali",
    image: "/rev4.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
  },
];

export default function Reviews() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >

          <h2 className= {`${pacifico.className} text-3xl md:text-4xl text-gray-900`}>
            Testimonials
          </h2>

        </motion.div>

        <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                duration: 2,
                type: "spring",
                stiffness: 80,
            }}
            viewport={{
                once: false,
                amount: 0.4,
            }}
            >

        <div className="overflow-hidden mt-16" ref={emblaRef}>
          <div className="flex">
            {reviews.map((item) => (
              <div
                key={item.name}
                className="min-w-full md:min-w-[33.333%] px-4"
              >
                <div className="bg-[#f3edeb] rounded-2xl shadow-md p-8 relative min-h-[250px]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover"
                  />

                  <FaQuoteRight className="absolute top-20 right-8 text-6xl text-gray-300" />

                  <p className="mt-8 text-gray-500 leading-relaxed text-sm">
                    {item.text}
                  </p>

                  <h3 className={`${pacifico.className} mt-6 text-2xl font-bold text-gray-800 dark:text-white`}>
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-4 mt-10">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? "bg-gray-900 scale-125"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}




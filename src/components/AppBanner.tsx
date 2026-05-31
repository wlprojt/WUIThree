"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AppBanner() {
  return (
    <section
      className="relative py-14 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: "url('/coffee_beans_bg.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 80,
          }}
          className="max-w-xl"
        >
          <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">
            Coffee Cafe is available for <br />
            Android and IOS
          </h2>

          <div className="flex items-center gap-5 mt-8 flex-wrap">
            <Image
              src="/app_store.png"
              alt="App Store"
              width={190}
              height={60}
              className="w-[170px] md:w-[190px] h-auto"
            />

            <Image
              src="/play_store.png"
              alt="Google Play"
              width={190}
              height={60}
              className="w-[170px] md:w-[190px] h-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
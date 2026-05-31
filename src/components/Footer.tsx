"use client";

import Link from "next/link";
import { Pacifico } from "next/font/google";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <footer
      className="relative bg-cover bg-center bg-no-repeat text-white overflow-hidden"
      style={{
        backgroundImage: "url('/coffee_footer.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative max-w-7xl mx-auto px-6 py-14 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h2 className={`${pacifico.className} text-4xl mb-5`}>
              Coffee Cafe
            </h2>

            <p className="text-white leading-7 max-w-sm">
              Crafted Coffee, Cozy Vibes, Unforgettable Moments – Your Perfect
              Espresso Escape
            </p>

            <Link
              href="#"
              className="inline-block mt-6 bg-[#3d2517] hover:bg-[#4a2d1d] px-5 py-3 rounded-full text-sm font-semibold transition"
            >
              Visit our YouTube Channel
            </Link>
          </div>

          {/* Footer Links */}
          <FooterColumn title="Footer Links" />

          {/* Quick Links */}
          <FooterColumn title="Quick Links" />

          {/* Address */}
          <div>
            <h3 className="text-xl font-bold mb-5">Address</h3>
            <p>Noida, India</p>
            <p className="mt-4">+91 1234567890</p>

            <div className="flex items-center gap-4 mt-8 text-3xl">
              <Link href="#">
                <FaFacebook className="hover:scale-110 transition" />
              </Link>
              <Link href="#">
                <FaLinkedin className="hover:scale-110 transition" />
              </Link>
              <Link href="#">
                <FaInstagram className="hover:scale-110 transition" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
}: {
  title: string;
}) {
  const links = ["Home", "About", "Contact", "Blog"];

  return (
    <div
    >
      <h3 className="text-xl font-bold mb-5">{title}</h3>

      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link}>
            <Link
              href="#"
              className="hover:text-white/70 transition"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";

import bgimg3 from "../assets/bgimg3.png";
import logo from "../assets/logo.png";

const Footer = () => {

  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    alert("Subscribed Successfully!");

    setEmail("");
  };



  return (
    <footer className="bg-white pt-24">

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6"
      >
        <div
          className="rounded-3xl bg-cover bg-center bg-no-repeat p-10 lg:p-14"
          style={{ backgroundImage: `url(${bgimg3})` }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            <h2 className="text-white text-4xl lg:text-5xl font-bold leading-tight">
              Be the First to Know <br />
              About New Offers!
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white rounded-xl px-6 py-5 outline-none w-full sm:w-[320px]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubscribe}
                className="bg-[#8BC89D] hover:bg-[#78b88a] text-white px-8 py-5 rounded-xl font-semibold transition-all"
              >
                Subscribe
              </motion.button>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-[#21465B] text-3xl font-bold mb-8">
              Contact Us
            </h3>

            <div className="space-y-6 text-gray-600">

              <div>
                <h4 className="font-semibold text-[#21465B]">Email</h4>
                <p>needhelp@organia.com</p>
              </div>

              <div>
                <h4 className="font-semibold text-[#21465B]">Phone</h4>
                <p>666 888 888</p>
              </div>

              <div>
                <h4 className="font-semibold text-[#21465B]">Address</h4>
                <p>88 Road, Brooklyn Street, USA</p>
              </div>

            </div>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <img
              src={logo}
              alt="Belalea"
              className="w-56 mx-auto mb-6"
            />

            <p className="text-gray-600 leading-8">
              Follow us on social media
              <br />
              and never miss our latest offers.
            </p>

            <div className="flex justify-center gap-5 mt-8">

              {[FaInstagram, FaFacebookF, FaTwitter, FaPinterestP].map(
                (Icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      scale: 1.15,
                      rotate: 8,
                    }}
                    className="w-12 h-12 rounded-full bg-[#F2F8F5] flex items-center justify-center text-[#21465B] cursor-pointer"
                  >
                    <Icon />
                  </motion.div>
                )
              )}

            </div>
          </motion.div>

          {/* Utility */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-[#21465B] text-3xl font-bold mb-8">
              Utility Pages
            </h3>

            <ul className="space-y-5 text-gray-600">
              <li>Style Guide</li>
              <li>404 Not Found</li>
              <li>Password Protected</li>
              <li>Licences</li>
              <li>Changelog</li>
            </ul>
          </motion.div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
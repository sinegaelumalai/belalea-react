import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bgimg7 from "../assets/bgimg7.png";
import ContactForm from "../components/ContactForm";

import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";

const Contact = () => {
  return (
    <>
      <Navbar />

      {/* Banner */}
      <section
        className="relative h-[280px] md:h-[380px] lg:h-[420px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${bgimg7})` }}
      >
        <div className="absolute inset-0 bg-white/5"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-[#21465B] text-5xl md:text-6xl lg:text-7xl font-bold"
        >
          Contact
        </motion.h1>
      </section>

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 space-y-24">

          {/* Top Section */}

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Image */}

            <motion.img
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src={img1}
              alt="Contact"
              className="w-full rounded-3xl"
            />

            {/* Right Content */}

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <h2 className="text-[#21465B] text-4xl md:text-4xl font-bold leading-tight">
                We'd Love To Talk About
                <br />
                How We Can Work Together.
              </h2>

              <p className="text-gray-500 mt-6 leading-8">
                Simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>

              {/* Contact Boxes */}

              <div className="space-y-5 mt-10">

                <div className="flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5">

                  <div className="w-14 h-14 rounded-xl bg-[#F4F8F4] flex items-center justify-center text-[#8BC89D] text-3xl">
                    <HiOutlineMail />
                  </div>

                  <div>
                    <h4 className="font-bold text-[#21465B]">
                      Message
                    </h4>

                    <p className="text-gray-500">
                      support@belalea.com
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-5 bg-white shadow-lg rounded-2xl p-5">

                  <div className="w-14 h-14 rounded-xl bg-[#F4F8F4] flex items-center justify-center text-[#8BC89D] text-3xl">
                    <HiOutlinePhone />
                  </div>

                  <div>
                    <h4 className="font-bold text-[#21465B]">
                      Call Us
                    </h4>

                    <p className="text-gray-500">
                      +91 98765 43210
                    </p>
                  </div>

                </div>

              </div>

              {/* Social */}

              <div className="flex gap-4 mt-10">

                {[FaInstagram, FaFacebookF, FaTwitter, FaPinterestP].map(
                  (Icon, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.15 }}
                      className="w-12 h-12 rounded-full bg-[#F2F8F5] flex items-center justify-center text-[#21465B] cursor-pointer"
                    >
                      <Icon />
                    </motion.div>
                  )
                )}

              </div>

            </motion.div>

          </div>

          {/* Address Section */}

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <img
              src={img2}
              alt="Address"
              className="w-full rounded-3xl"
            />

            <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md absolute right-10 top-1/2 -translate-y-1/2">

              <p className="text-[#7AB870] text-3xl italic mb-3">
                Our Address
              </p>

              <h2 className="text-[#21465B] text-5xl font-bold mb-5">
                Find Us
              </h2>

              <p className="text-gray-500 leading-8 mb-8">
                We are located in a clean and eco-friendly
                environment.
              </p>

              <div className="space-y-6">

                <div className="flex gap-4">

                  <HiOutlineLocationMarker className="text-3xl text-[#8BC89D]" />

                  <div>

                    <h4 className="font-bold text-[#21465B]">
                      Office
                    </h4>

                    <p className="text-gray-500">
                      88 Road, Brooklyn Street, USA
                    </p>

                  </div>

                </div>

                <div className="flex gap-4">

                  <HiOutlineLocationMarker className="text-3xl text-[#8BC89D]" />

                  <div>

                    <h4 className="font-bold text-[#21465B]">
                      Factory
                    </h4>

                    <p className="text-gray-500">
                      125 Green Farm Road, USA
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      <ContactForm />

      <Footer />
    </>
  );
};

export default Contact;
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bgimg4 from "../assets/bgimg4.png";
import { GiFarmTractor } from "react-icons/gi";
import { PiPlantFill } from "react-icons/pi";
import food from "../assets/food.png";
import { FaCheckCircle, FaShoppingCart, FaLeaf, FaHeadset } from "react-icons/fa";
import veg3 from "../assets/veg3.png";
import oils from '../assets/oyil.png'
// import milk from '../assets/milk.png'

const About = () => {
  return (
    <>
      <Navbar />

      {/* About Banner */}
      <section
        className="relative h-[320px] md:h-[420px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${bgimg4})` }}
      >
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-white/10"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-[#21465B] text-5xl md:text-6xl lg:text-7xl font-bold"
        >
          About
        </motion.h1>
      </section>

      {/* Healthy Food Section */}

      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={food}
                alt="Healthy Food"
                className="w-full max-w-xl mx-auto"
              />
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <p className="script-font text-[#7AB870] text-4xl mb-3">
                About Us
              </p>

              <h2 className="text-[#21465B] text-4xl lg:text-5xl font-bold leading-tight mb-8">
                Natural Products <br />
                For A Healthy Life
              </h2>

              <p className="text-gray-500 leading-8 mb-6">
                Simply dummy text of the printing and typesetting industry.
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>

              <p className="text-gray-500 leading-8 mb-10">
                We carefully select natural ingredients and work closely
                with local farmers to ensure fresh and healthy products.
              </p>

              {/* Features */}

              <div className="grid sm:grid-cols-2 gap-8 mb-10">

                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#F4FBF8] flex items-center justify-center text-[#7AB870] text-3xl">
                    <GiFarmTractor />
                  </div>

                  <h4 className="text-[#21465B] text-xl font-semibold leading-snug">
                    Modern <br />
                    Agriculture
                  </h4>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#F4FBF8] flex items-center justify-center text-[#7AB870] text-3xl">
                    <PiPlantFill />
                  </div>

                  <h4 className="text-[#21465B] text-xl font-semibold leading-snug">
                    Chemical-Free <br />
                    Farming
                  </h4>
                </motion.div>

              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#21465B] hover:bg-[#17384A] text-white px-10 py-4 rounded-xl font-semibold transition"
              >
                Contact →
              </motion.button>

            </motion.div>

          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}

      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <p className="script-font text-[#7AB870] text-4xl mb-4">
                Why Choose Us?
              </p>

              <h2 className="text-[#21465B] text-4xl lg:text-5xl font-bold leading-tight mb-6">
                We Source Seeds <br />
                & Nuts From The <br />
                Best Farmers
              </h2>

              <p className="text-gray-500 leading-8 mb-8">
                We carefully select premium ingredients directly from trusted
                farmers to ensure freshness, nutrition, and superior quality.
              </p>

              {/* Point 1 */}
              <div className="mb-8">

                <div className="inline-flex items-center gap-3 bg-[#F5F5F5] rounded-full px-6 py-4 font-semibold text-[#21465B]">
                  <FaCheckCircle className="text-[#7AB870]" />
                  100% Natural Products
                </div>

                <p className="text-gray-500 mt-4 ml-6">
                  Premium organic products made with natural ingredients.
                </p>

              </div>

              {/* Point 2 */}
              <div>

                <div className="inline-flex items-center gap-3 bg-[#F5F5F5] rounded-full px-6 py-4 font-semibold text-[#21465B]">
                  <FaCheckCircle className="text-[#7AB870]" />
                  Certified Quality Standards
                </div>

                <p className="text-gray-500 mt-4 ml-6">
                  Every product meets strict quality and safety standards.
                </p>

              </div>

            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={veg3}
                alt="Organic Food"
                className="w-full rounded-3xl"
              />
            </motion.div>

          </div>

          {/* Bottom Cards */}

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            {[
              {
                icon: <FaShoppingCart />,
                title: "Availability",
                desc: "Available in leading supermarkets."
              },
              {
                icon: <FaLeaf />,
                title: "100% Fresh",
                desc: "Fresh products directly from local farms."
              },
              {
                icon: <FaHeadset />,
                title: "Support",
                desc: "Our team is always ready to help you."
              },
            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white rounded-3xl shadow-lg p-10 text-center"
              >

                <div className="w-20 h-20 mx-auto rounded-2xl bg-[#F4FBF8] flex items-center justify-center text-[#21465B] text-3xl mb-6">
                  {item.icon}
                </div>

                <h3 className="text-[#21465B] text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>
      </section>

      {/* Products Section */}

      {/* Best Offers Section */}

      <section className="bg-[#96BE99] py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="flex flex-col lg:flex-row justify-between items-center mb-14">

            <motion.h2
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-white text-5xl font-bold"
            >
              Best Offers This Month
            </motion.h2>

            <motion.button
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 lg:mt-0 bg-[#F2C94C] text-[#21465B] px-10 py-4 rounded-xl font-semibold shadow-lg"
            >
              View All →
            </motion.button>

          </div>

          {/* Products */}

          {(() => {

            const products = [
              "Pumpkin Oil 250ml",
              "Sesame Oil 250ml",
              "Walnut Oil 250ml",
              "Hemp Oil 250ml",
            ];

            return (

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {products.map((item, index) => (

                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 70 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    whileHover={{
                      y: -10,
                      scale: 1.03,
                    }}
                    className="bg-white rounded-3xl p-5 shadow-lg"
                  >

                    <span className="inline-block bg-[#21465B] text-white text-xs px-3 py-1 rounded-md mb-4">
                      Oil
                    </span>

                    <div className="bg-[#fafafa] rounded-2xl flex justify-center items-center h-72">

                      <img
                        src={oils}
                        alt={item}
                        className="h-56 object-contain transition duration-300 hover:scale-110"
                      />

                    </div>

                    <h3 className="mt-5 text-[#21465B] font-semibold">
                      {item}
                    </h3>

                  </motion.div>

                ))}

              </div>

            );

          })()}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
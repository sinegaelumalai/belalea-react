import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import bgimg5 from "../assets/bgimg5.png";
import oil from "../assets/oyil.png";
import milk from "../assets/milk.png";

const Shop = () => {
  const products = [
    { id: 1, type: "Oil", image: oil, title: "Pumpkin Oil 250ml" },
    { id: 2, type: "Flour", image: oil, title: "Sesame Oil 250ml" },
    { id: 3, type: "Grains", image: oil, title: "Walnut Oil 250ml" },
    { id: 4, type: "Oil", image: oil, title: "Hemp Oil 250ml" },

    { id: 5, type: "Oil", image: milk, title: "Rice Flour" },
    { id: 6, type: "Flour", image: milk, title: "Rice Flour" },
    { id: 7, type: "Grains", image: milk, title: "Rice Flour" },
    { id: 8, type: "Oil", image: milk, title: "Rice Flour" },

    { id: 9, type: "Oil", image: oil, title: "Pumpkin Oil 250ml" },
    { id: 10, type: "Flour", image: oil, title: "Sesame Oil 250ml" },
    { id: 11, type: "Grains", image: oil, title: "Walnut Oil 250ml" },
    { id: 12, type: "Oil", image: oil, title: "Hemp Oil 250ml" },
  ];

  return (
    <>
      <Navbar />

      {/* Shop Banner */}
      <section
        className="relative h-[280px] md:h-[380px] lg:h-[420px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${bgimg5})` }}
      >
        <div className="absolute inset-0 bg-white/5"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-[#21465B] text-5xl md:text-6xl lg:text-7xl font-bold"
        >
          Shop
        </motion.h1>
      </section>

      {/* Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((item, index) => (

              <Link
                key={item.id}
                to="/shop-single"
                state={item}
                className="block"
              >

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.05,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  className="bg-[#FAFAFA] rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                >

                  {/* Category */}
                  <span className="inline-block bg-[#21465B] text-white text-xs px-3 py-1 rounded-md mb-4">
                    {item.type}
                  </span>

                  {/* Product Image */}
                  <div className="bg-white rounded-2xl h-72 flex items-center justify-center">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-56 object-contain transition-transform duration-300 group-hover:scale-110"
                    />

                  </div>

                  {/* Product Name */}
                  <h3 className="mt-5 text-[#21465B] font-semibold text-[16px]">
                    {item.title}
                  </h3>

                </motion.div>

              </Link>

            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Shop;
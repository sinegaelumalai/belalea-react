import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bgimg6 from "../assets/bgimg6.png";
import veg1 from "../assets/veg1.png";
import veg2 from "../assets/veg2.png";
import veg4 from "../assets/veg4.png";
import veg5 from "../assets/veg5.png";
import veg6 from "../assets/veg6.png";
import veg7 from "../assets/veg7.png";
import { Link } from "react-router-dom";
const Blog = () => {
  return (
    <>
      <Navbar />

      {/* Blog Banner */}
      <section
        className="relative h-[280px] md:h-[380px] lg:h-[420px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${bgimg6})` }}
      >
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-white/5"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-[#21465B] text-5xl md:text-6xl lg:text-7xl font-bold"
        >
          Blog
        </motion.h1>
      </section>

      {/* Blog Cards */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {(() => {
            const blogs = [
              {
                id: 1,
                image: veg1,
                title: "The Benefits of Vitamin D & How to Get It",
              },
              {
                id: 2,
                image: veg2,
                title: "The Benefits of Vitamin D & How to Get It",
              },
              {
                id: 3,
                image: veg4,
                title: "Benefits of Vitamin C & How to Get It",
              },
              {
                id: 4,
                image: veg5,
                title: "Research More Organic Foods",
              },
              {
                id: 5,
                image: veg6,
                title: "Everyday Fresh Fruits",
              },
              {
                id: 6,
                image: veg7,
                title: "Don't Use Plastic Products",
              },
            ];

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {blogs.map((blog, index) => (

                  <Link
                    key={blog.id}
                    to={`/blog/${blog.id}`}
                    className="block"
                  >

                    <motion.div
                      initial={{ opacity: 0, y: 60 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.7,
                        delay: index * 0.15,
                      }}
                      whileHover={{
                        y: -8,
                      }}
                      className="relative group cursor-pointer"
                    >

                      {/* Image */}
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-[420px] object-cover rounded-3xl transition duration-500 group-hover:scale-[1.02]"
                      />

                      {/* Date */}
                      <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-white shadow-lg flex flex-col justify-center items-center">

                        <span className="font-bold text-[#21465B]">
                          25
                        </span>

                        <span className="text-xs text-[#21465B]">
                          Nov
                        </span>

                      </div>

                      {/* Content */}
                      <div className="absolute left-6 right-6 bottom-6 bg-white rounded-3xl p-7 shadow-xl">

                        <h3 className="text-[#21465B] text-xl font-bold leading-snug">
                          {blog.title}
                        </h3>

                        <p className="text-gray-500 text-sm mt-3 leading-7">
                          Simply dummy text of the printing and
                          typesetting industry. Lorem Ipsum.
                        </p>

                        <span className="inline-block mt-5 text-[#21465B] font-semibold group-hover:text-[#7AB870] transition">
                          Read More →
                        </span>

                      </div>

                    </motion.div>

                  </Link>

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

export default Blog;
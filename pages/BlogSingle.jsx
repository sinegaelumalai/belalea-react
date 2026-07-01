import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import veg1 from "../assets/veg1.png";
import veg2 from "../assets/veg2.png";
import veg4 from "../assets/veg4.png";
import veg5 from "../assets/veg5.png";
import veg6 from "../assets/veg6.png";
import veg7 from "../assets/veg7.png";

const BlogSingle = () => {
  const { id } = useParams();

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

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <>
        <Navbar />
        <div className="py-40 text-center text-4xl font-bold">
          Blog Not Found
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          {/* Hero Image */}
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            src={blog.image}
            alt={blog.title}
            className="w-full h-[500px] object-cover rounded-[35px]"
          />

          {/* White Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-[30px] shadow-2xl p-8 md:p-12 -mt-20 relative max-w-[92%] mx-auto"
          >

            <p className="text-gray-500 text-sm mb-4">
              Date Published : February 6, 2024
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#21465B] mb-6 leading-tight">
              {blog.title}
            </h1>

            <p className="text-gray-600 leading-8">
              Established fact that a reader will be distracted by the readable
              content of a page when looking at its layout. The point of using
              Lorem Ipsum is that it has a more-or-less normal distribution of
              letters.
            </p>

          </motion.div>

          {/* Article */}

          <div className="max-w-4xl mx-auto mt-20">

            <p className="text-gray-600 leading-8 mb-10">
              Uniquely matrix economically sound value through cooperative
              technology. Competently parallel task fully researched data and
              enterprise process improvements. Collaboratively expedite quality
              manufactured products via client-focused results quickly
              communicate enabled technology and turnkey leadership skills.
            </p>

            <h2 className="text-4xl font-bold text-[#21465B] mb-6">
              Preferred Form of Vitamin D?
            </h2>

            <p className="text-gray-600 leading-8">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more-or-less normal
              distribution of letters, as opposed to using 'Content here,
              content here', making it look like readable English.
            </p>

            <ul className="list-disc pl-6 mt-8 space-y-4 text-gray-600">
              <li>Publishing packages and web page editors.</li>
              <li>Content here, content here, making it look readable.</li>
              <li>Packages and web page editors.</li>
            </ul>

            {/* Quote */}

            <div className="bg-[#F6F5F2] rounded-3xl p-10 text-center my-16">

              <p className="text-[#21465B] text-xl italic font-semibold leading-9">
                “The first rule of any organic used in a business is that
                nature applied to an efficient operation will magnify the
                efficiency. The second is that organic applied to an inefficient
                operation will magnify the health.”
              </p>

            </div>

            <h2 className="text-4xl font-bold text-[#21465B] mb-6">
              Make Perfect Organic Product With Us
            </h2>

            <p className="text-gray-600 leading-8 mb-8">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more-or-less normal
              distribution of letters.
            </p>

            <ol className="list-decimal pl-6 space-y-4 text-gray-600 leading-8">
              <li>Publishing packages and web page editors.</li>
              <li>Content here, content here, making it look readable.</li>
              <li>Packages and web page editors.</li>
              <li>More-or-less normal distribution of letters.</li>
            </ol>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default BlogSingle;
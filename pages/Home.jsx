import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import bgimg from "../assets/bgimg.png";
import hm1 from "../assets/hm1.png";
import hm2 from "../assets/hm2.png";
import bgimg1 from "../assets/bgimg1.png";
import { GiFruitBowl } from "react-icons/gi";
import { TbCertificate } from "react-icons/tb";
import oil from "../assets/oyil.png";
import milk from "../assets/milk.png";
import bgimg2 from "../assets/bgimg2.png";
import user from "../assets/user.png";
import oils from "../assets/oyil.png";
import nature from "../assets/nature.png";
import bx1 from "../assets/bx1.png";
import bx2 from "../assets/bx2.png";
import bx3 from "../assets/bx3.png";
import veg1 from "../assets/veg1.png";
import veg2 from "../assets/veg2.png";
import bgimg3 from "../assets/bgimg3.png";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

import Footer from "../components/Footer";

const Home = () => {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
<section
  className="h-screen bg-cover bg-no-repeat flex items-center"
  style={{
    backgroundImage: `url(${bgimg})`,
    backgroundPosition: "center 80px",
  }}
>
                <div className="w-full px-6 lg:px-20 xl:px-32">
                    <div className="max-w-[520px]">

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, x: -60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="script-font text-[#7AB870] text-4xl md:text-5xl mb-5"
                        >
                            100% Natural
                        </motion.p>

                        {/* Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-[#21465B] text-4xl md:text-4xl lg:text-7xl font-bold leading-tight"
                        >
                            Farm Fresh <br />
                            Oils & Flour
                        </motion.h1>

                        {/* Button */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            whileHover={{ scale: 1.08, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to="/contact"
                                className="inline-block mt-10 bg-[#F2C94C] hover:bg-[#E9BE3E] text-[#21465B] font-semibold px-10 py-4 rounded-xl shadow-lg transition-all duration-300"
                            >
                                Shop Now
                            </Link>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Offer Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* Left Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            whileHover={{ scale: 1.03 }}
                            className="relative overflow-hidden rounded-3xl"
                        >
                            <img
                                src={hm1}
                                alt="New Offer"
                                className="w-full rounded-3xl transition duration-500 hover:scale-105"
                            />

                            <div className="absolute top-10 left-10">
                                <h4 className="script-font text-white text-4xl md:text-5xl mb-3">
                                    New!
                                </h4>

                                <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight">
                                    Fresh <br />
                                    Butter
                                </h2>
                            </div>
                        </motion.div>

                        {/* Right Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            whileHover={{ scale: 1.03 }}
                            className="relative overflow-hidden rounded-3xl"
                        >
                            <img
                                src={hm2}
                                alt="Discount Offer"
                                className="w-full rounded-3xl transition duration-500 hover:scale-105"
                            />

                            <div className="absolute top-10 left-10">
                                <h4 className="script-font text-[#7AB870] text-4xl md:text-5xl mb-3">
                                    Discount!
                                </h4>

                                <h2 className="text-[#21465B] text-4xl md:text-5xl font-bold leading-tight">
                                    Get 20% <br />
                                    Off
                                </h2>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* About Section */}

            <section
                className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center px-10"
                style={{ backgroundImage: `url(${bgimg1})` }}
            >
                <div className="w-full max-w-7xl mx-auto px-6 lg:px-20">

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                        className="ml-auto max-w-xl"
                    >
                        {/* Subtitle */}
                        <p className="script-font text-[#7AB870] text-4xl mb-3">
                            About Us
                        </p>

                        {/* Heading */}
                        <h2 className="text-[#21465B] text-4xl md:text-5xl lg:text-4xl font-bold leading-tight mb-6">
                            We work only with
                            <br />
                            quality ingredients
                            <br />
                            from local farmers
                        </h2>

                        {/* Paragraph */}
                        <p className="text-gray-600 leading-8 mb-10">
                            Working with local farmers helps us deliver fresh,
                            high-quality ingredients while supporting local
                            communities and sustainable agriculture.
                        </p>

                        {/* Feature 1 */}
                        <motion.div
                            whileHover={{ x: 8 }}
                            className="flex gap-5 mb-8"
                        >
                            <div className="w-16 h-16 rounded-xl bg-white shadow-md flex items-center justify-center text-3xl">
                                🌿
                            </div>

                            <div>
                                <h4 className="text-[#21465B] text-2xl font-bold">
                                    Natural Products
                                </h4>

                                <p className="text-gray-500 mt-2">
                                    Fresh products made without harmful additives.
                                </p>
                            </div>
                        </motion.div>

                        {/* Feature 2 */}
                        <motion.div
                            whileHover={{ x: 8 }}
                            className="flex gap-5 mb-10"
                        >
                            <div className="w-16 h-16 rounded-xl bg-white shadow-md flex items-center justify-center text-3xl">
                                ✅
                            </div>

                            <div>
                                <h4 className="text-[#21465B] text-2xl font-bold">
                                    High Quality Standards
                                </h4>

                                <p className="text-gray-500 mt-2">
                                    Every product is carefully checked before delivery.
                                </p>
                            </div>
                        </motion.div>

                        {/* Button */}
                        <Link to="/about">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[#21465B] text-white px-10 py-4 rounded-xl font-semibold"
                            >
                                Learn More
                            </motion.button>
                        </Link>

                    </motion.div>

                </div>
            </section>

            {/* Products Section */}

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <p className="script-font text-[#7AB870] text-4xl mb-2">
                            Categories
                        </p>

                        <h2 className="text-[#21465B] text-5xl font-bold">
                            Our Products
                        </h2>
                    </motion.div>

                    {(() => {
                        const products = [
                            { id: 1, name: "Pumpkin Oil 250ml", type: "Oil", image: oil },
                            { id: 2, name: "Sesame Oil 250ml", type: "Flour", image: oil },
                            { id: 3, name: "Walnut Oil 250ml", type: "Grains", image: oil },
                            { id: 4, name: "Hemp Oil 250ml", type: "Oil", image: oil },
                            { id: 5, name: "Rice Flour", type: "Oil", image: milk },
                            { id: 6, name: "Rice Flour", type: "Flour", image: milk },
                            { id: 7, name: "Rice Flour", type: "Grains", image: milk },
                            { id: 8, name: "Rice Flour", type: "Oil", image: milk },
                        ];

                        return (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                                {products.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 60 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: item.id * 0.08 }}
                                        whileHover={{
                                            y: -10,
                                            scale: 1.03,
                                        }}
                                        className="bg-[#FAFAFA] rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all"
                                    >
                                        <span className="inline-block bg-[#21465B] text-white text-xs px-3 py-1 rounded-md mb-4">
                                            {item.type}
                                        </span>

                                        <div className="bg-white rounded-xl flex items-center justify-center h-64">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-52 object-contain transition duration-300 hover:scale-110"
                                            />
                                        </div>

                                        <h4 className="mt-5 text-[#21465B] font-semibold">
                                            {item.name}
                                        </h4>
                                    </motion.div>
                                ))}

                            </div>
                        );
                    })()}

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-center mt-16"
                    >
                        <button
                            className="bg-[#21465B] hover:bg-[#18384B] text-white px-12 py-4 rounded-xl font-semibold transition-all duration-300"
                        >
                            View All
                        </button>
                    </motion.div>

                </div>
            </section>

            {/* Testimonials Section */}

            <section
                className="relative py-28 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${bgimg2})` }}
            >
                <div className="max-w-6xl mx-auto px-6 text-center">

                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="script-font text-[#7AB870] text-4xl mb-3">
                            Reviews
                        </p>

                        <h2 className="text-[#21465B] text-5xl font-bold mb-10">
                            What Our Customers Say?
                        </h2>
                    </motion.div>

                    {/* Profile */}
                    <motion.img
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        src={user}
                        alt="Customer"
                        className="w-24 h-24 rounded-full mx-auto mb-5 border-4 border-white shadow-lg object-cover"
                    />

                    {/* Stars */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-orange-400 text-2xl mb-5"
                    >
                        ★★★★★
                    </motion.div>

                    {/* Review */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="max-w-2xl mx-auto text-gray-500 leading-8"
                    >
                        Simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever
                        since the 1500s.
                    </motion.p>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8 mb-16">
                        <span className="w-3 h-3 rounded-full bg-[#7AB870]"></span>
                        <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                        <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                    </div>

                    <hr className="border-gray-200 mb-16" />

                    {/* Statistics */}
                    {(() => {
                        const stats = [
                            { value: "100%", text: "Organic" },
                            { value: "15", text: "Products" },
                            { value: "150+", text: "Stores" },
                            { value: "5+", text: "Years" },
                        ];

                        return (
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">

                                {stats.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 60 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2 }}
                                        whileHover={{ scale: 1.08 }}
                                        className="w-44 h-44 mx-auto rounded-full border-4 border-[#8BC89D] bg-white/70 backdrop-blur flex flex-col justify-center items-center"
                                    >
                                        <h3 className="text-[#21465B] text-5xl font-bold">
                                            {item.value}
                                        </h3>

                                        <p className="mt-2 text-[#21465B] font-medium">
                                            {item.text}
                                        </p>
                                    </motion.div>
                                ))}

                            </div>
                        );
                    })()}

                </div>
            </section>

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

            {/* Eco Friendly Section */}

            <section className="py-24 bg-[#F8FBF8] overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    <div className="grid lg:grid-cols-2 items-center">

                        {/* Left Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img
                                src={nature}
                                alt="Nature"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Right Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-white lg:-ml-12 rounded-l-[50px] px-8 py-6 md:px-10 md:py-8 lg:px-12 lg:py-10 shadow-xl"                        >
                            <p className="script-font text-[#7AB870] text-4xl mb-3">
                                Eco Friendly
                            </p>

                            <h2 className="text-[#21465B] text-4xl md:text-5xl font-bold leading-tight mb-6">
                                Creating a <br />
                                Healthy Future
                            </h2>

                            <div className="space-y-5">

                                <motion.div
                                    whileHover={{ x: 8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-[#21465B] text-2xl font-bold mb-2">
                                        Modern Agriculture
                                    </h3>

                                    <p className="text-gray-500 leading-6">
                                        Sustainable farming methods that help produce
                                        healthier and higher quality products.
                                    </p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-[#21465B] text-2xl font-bold mb-2">
                                        Advanced Production
                                    </h3>

                                    <p className="text-gray-500 leading-7">
                                        Modern production techniques ensure freshness,
                                        quality, and food safety.
                                    </p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-[#21465B] text-2xl font-bold mb-2">
                                        Natural Products
                                    </h3>

                                    <p className="text-gray-500 leading-7">
                                        We focus on natural ingredients and eco-friendly
                                        production for a healthier lifestyle.
                                    </p>
                                </motion.div>

                            </div>
                        </motion.div>

                    </div>

                </div>
            </section>

            {/* Category Banner Section */}

            <section className="py-24 bg-[#F4FBF8]">
                <div className="max-w-7xl mx-auto px-6">

                    {(() => {
                        const banners = [
                            {
                                id: 1,
                                image: bx1,
                                title: "Natural Oils",
                            },
                            {
                                id: 2,
                                image: bx2,
                                title: "New Arrivals",
                            },
                            {
                                id: 3,
                                image: bx3,
                                title: "Healthy Flour",
                            },
                        ];

                        return (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                                {banners.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 60 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.7,
                                            delay: index * 0.2,
                                        }}
                                        whileHover={{ y: -8 }}
                                        className="relative overflow-hidden rounded-xl group cursor-pointer"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl px-10 py-5 shadow-lg"
                                        >
                                            <h3 className="text-[#21465B] text-xl font-semibold whitespace-nowrap">
                                                {item.title}
                                            </h3>
                                        </motion.div>
                                    </motion.div>
                                ))}

                            </div>
                        );
                    })()}

                </div>
            </section>

            {/* Blog Section */}

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <div className="flex flex-col lg:flex-row justify-between items-center mb-16">

                        <div>
                            <p className="script-font text-[#7AB870] text-4xl mb-3">
                                Latest News
                            </p>

                            <h2 className="text-[#21465B] text-4xl md:text-5xl font-bold leading-tight">
                                Organic Product News <br />
                                & More
                            </h2>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-8 lg:mt-0 border-2 border-[#21465B] text-[#21465B] px-8 py-4 rounded-xl font-semibold"
                        >
                            More News →
                        </motion.button>

                    </div>

                    {(() => {
                        const blogs = [
                            {
                                id: 1,
                                image: veg1,
                                day: "25",
                                month: "Aug",
                                title: "Vitamin Dressing for Summer Salad",
                                desc: "Simply dummy text of the printing and typesetting industry.",
                            },
                            {
                                id: 2,
                                image: veg2,
                                day: "25",
                                month: "Oct",
                                title: "Which Vitamins Are Missing in Autumn?",
                                desc: "Simply dummy text of the printing and typesetting industry.",
                            },
                        ];

                        return (
                            <div className="grid md:grid-cols-2 gap-10">

                                {blogs.map((blog, index) => (
                                    <motion.div
                                        key={blog.id}
                                        initial={{ opacity: 0, y: 60 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: index * 0.2 }}
                                        whileHover={{ y: -8 }}
                                        className="relative"
                                    >

                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            className="w-full h-[430px] object-cover rounded-3xl"
                                        />

                                        {/* Date */}
                                        <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-white shadow-lg flex flex-col justify-center items-center">
                                            <span className="font-bold text-[#21465B]">
                                                {blog.day}
                                            </span>
                                            <span className="text-xs text-[#21465B]">
                                                {blog.month}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <div className="absolute left-6 right-6 bottom-6 bg-white rounded-3xl p-8 shadow-xl">

                                            <h3 className="text-[#21465B] text-2xl font-bold mb-3">
                                                {blog.title}
                                            </h3>

                                            <p className="text-gray-500 leading-7 mb-6">
                                                {blog.desc}
                                            </p>

                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="bg-[#F2C94C] text-[#21465B] px-8 py-3 rounded-xl font-semibold"
                                            >
                                                Read More
                                            </motion.button>

                                        </div>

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

export default Home;
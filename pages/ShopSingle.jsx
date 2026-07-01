import { useState } from "react";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bgimg8 from "../assets/bgimg8.jpg";
import milk from "../assets/milk.png";
import oyil from "../assets/oyil.png";


const ShopSingle = () => {

  const { state } = useLocation();

  const product = state || {
    title: "Rice Flour",
    image: milk,
    type: "Flour",
  };

  const [image, setImage] = useState(product.image);

  return (
    <>
      <Navbar />

      <section
        className="pt-24 h-64 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${bgimg8})` }}
      >
        <h1 className="text-5xl font-bold text-[#27485d]">
          {product.title}
        </h1>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16">

        <div>
          <div className="shadow-[0_8px_40px_rgba(0,0,0,0.15)] rounded-2xl p-8">
            <img
              src={image}
              alt=""
              className="w-full h-[350px] object-contain"
            />
          </div>

          <div className="flex gap-3 mt-5">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={product.image}
                onClick={() => setImage(product.image)}
                className="w-20 h-20 shadow-[0_8px_40px_rgba(0,0,0,0.15)] rounded-lg cursor-pointer p-2"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-[#27485d] mb-6">
            {product.title}
          </h2>

          <p className="text-gray-500 leading-8 mb-6">
            {product.description}
          </p>

          <p className="text-gray-500 leading-8 mb-8">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>

          <div className="flex gap-5">
            <button className="bg-pink-600 text-white px-8 py-3 rounded-lg">
              Wildberries
            </button>

            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
              OZON
            </button>
          </div>

        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center text-[#27485d] mb-12">
          Похожие продукты
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="shadow-[0_8px_40px_rgba(0,0,0,0.15)] rounded-xl p-5 text-center hover:shadow-lg"
            >
              <img
                src={oyil}
                className="w-full h-56 object-contain"
              />

              <p className="mt-4">
                Масло тыквенное, 250мл
              </p>
            </div>
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default ShopSingle;
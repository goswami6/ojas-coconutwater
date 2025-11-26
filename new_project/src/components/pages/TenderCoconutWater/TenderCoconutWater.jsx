import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import BannerSlider from "../../sections/BannerSlider";
import logo from "../../../assets/logo4.png";
import HighlightCards from "../../sections/HighlightSection";
import CoconutBenefits from "../../sections/CoconutBenefits";
import products1 from "../../../assets/product/product1.png";
const products = [
  {
    id: 1,
    link: "/tender-coconut-water",
     defaultImg: products1,   // ✅ Not inside {}
    hoverImg: products1,  
    title: "Tender Coconut Water",
    description:
      "Refresh yourself with the natural goodness of B Natural Tender Coconut Water — sourced from the finest coconuts to give you pure, natural hydration!",
    size: "750ml",
  },
];


const TenderCoconutWater = () => {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <>
      <BannerSlider />

      {/* Main Section */}
      <div className="w-full py-16 px-6 md:px-16 mb-20">

      <div className="max-w-6xl mx-auto text-center mb-16">
        <img src={logo} className="mx-auto w-40 mb-5" />
        <h2 className="text-3xl font-bold text-green-800 mb-3">
          Coconut Water
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Refresh and quench your thirst with our natural coconut water!
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {products.map((item) => (
          <Link
            key={item._id}
            to={item.link}
            className="group block p-6 rounded-xl border bg-white hover:shadow-xl transition duration-300"
          >
            <div className="relative mb-5 w-[250px] h-[300px] mx-auto">
              <img
                src={item.defaultImg}
                className="w-full h-full object-cover rounded-xl group-hover:opacity-0 transition duration-500"
              />
              <img
                src={item.hoverImg}
                className="absolute top-0 left-0 w-full h-full object-cover rounded-xl opacity-0 group-hover:opacity-100 transition duration-500"
              />
            </div>

            <p className="text-gray-700 mb-4">{item.description}</p>

            <div>
              <p className="text-sm text-gray-600">Available in</p>
              <h3 className="text-xl font-semibold text-green-700">
                {item.size}
              </h3>
            </div>
          </Link>
        ))}
      </div>

    </div>
<CoconutBenefits />
      <HighlightCards />
    </>
  );
};

export default TenderCoconutWater;



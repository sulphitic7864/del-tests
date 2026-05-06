import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const pricingData = [
  { title: "Innovate" },
  { title: "Create" },
  { title: "Scale" },
];

export default function Pricing() {
  return (
    <div className=" py-16 ">
      {/* Heading with lines */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex-grow h-[1px] bg-primary"></div>

        <div className="flex items-center justify-center text-center">
          <span className="border border-primary px-10 py-1 rounded-md md:text-4xl text-2xl text-text-color font-semibold">
            Pricing
          </span>
        </div>

        <div className="flex-grow h-[1px] bg-gray-600"></div>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 grid-cols-1 lg:gap-10 gap-5  px-[5%]">
        {pricingData.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="  md:text-4xl text-2xl text-text-color font-normal md:my-4 my-2 capitalize">
                {item.title}
              </h3>

              <p className="lg:text-xl md:text-base text-sm fustat text-black font-normal  mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              <ul className="space-y-3 mb-8">
                {[1, 2, 3].map((_, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 lg:text-lg md:text-sm text-xs fustat text-black font-normal"
                  >
                    <FaCheck className="text-primary text-base" />
                    Access to core assessments
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center xl:justify-start justify-center">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-20 py-2 md:w-auto w-full rounded-md shadow-md "
              >
                Purchase
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

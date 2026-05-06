import { motion } from "framer-motion";
import card1 from "/card1.png";
import card2 from "/card2.png";
import card3 from "/card3.png";

const cardVariants = {
  hiddenLeft: {
    opacity: 0,
    x: -120,
    scale: 0.95,
  },
  hiddenRight: {
    opacity: 0,
    x: 120,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function HeroCardsSection() {
  return (
    <section className="w-full py-16 space-y-10">
      {/* CARD 1 */}
      <div className="flex items-center justify-between gap-10 lg:mx-0 mx-5">
        <div className="lg:w-[60%] w-full">
          <motion.div
            variants={cardVariants}
            initial="hiddenLeft"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="flex flex-col md:flex-row items-center bg-white rounded-r-2xl lg:rounded-l-none rounded-l-2xl shadow-md md:px-10 px-5 md:py-7 py-5 gap-6"
          >
            <div className="w-full md:w-2/3">
              <h2 className="uppercase font-semibold text-3xl text-text-color">
                STRIVE
              </h2>
              <div className="border border-gray-400 w-20"></div>
              <p className="text-text-color mt-2">
                To hire the best, organizations must define their needs clearly,
                evaluate candidates carefully, and create an environment that
                attracts top talent.
              </p>
            </div>

            <motion.img
              src={card1}
              className="rounded-xl w-full md:w-1/3 h-[180px] object-cover"
              whileHover={{ scale: 1.05 }}
            />
          </motion.div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="flex items-center justify-between gap-10 lg:mx-0 mx-5">
        <div className="lg:w-[60%] w-full ml-auto">
          <motion.div
            variants={cardVariants}
            initial="hiddenRight"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="flex flex-col md:flex-row items-center bg-white rounded-l-2xl lg:rounded-r-none rounded-r-2xl shadow-md md:px-10 px-5 md:py-7 py-5 gap-6"
          >
            <motion.img
              src={card2}
              className="rounded-xl w-full md:w-1/3 h-[180px] object-cover"
              whileHover={{ scale: 1.05 }}
            />

            <div className="w-full md:w-2/3">
              <h2 className="uppercase font-semibold text-3xl text-text-color">
                Win-Win Situation
              </h2>
              <div className="border border-gray-400 w-20"></div>
              <p className="text-text-color mt-2">
                Investing in employee welfare boosts success by enhancing job
                satisfaction, strengthening loyalty, and encouraging employees
                to perform at their best.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CARD 3 */}
      <div className="flex items-center justify-between gap-10 lg:mx-0 mx-5">
        <div className="lg:w-[60%] w-full">
          <motion.div
            variants={cardVariants}
            initial="hiddenLeft"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="flex flex-col md:flex-row items-center bg-white rounded-r-2xl lg:rounded-l-none rounded-l-2xl shadow-md md:px-10 px-5 md:py-7 py-5 gap-6"
          >
            <div className="w-full md:w-2/3">
              <h2 className="uppercase font-semibold text-3xl text-text-color">
                Soft Skills Matter
              </h2>
              <div className="border border-gray-400 w-20"></div>
              <p className="text-text-color mt-2">
                Soft skills are often the advantage in career advancement. While
                technical skills may get people hired, soft skills usually move
                them into leadership roles.
              </p>
            </div>

            <motion.img
              src={card3}
              className="rounded-xl w-full md:w-1/3 h-[180px] object-cover"
              whileHover={{ scale: 1.05 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

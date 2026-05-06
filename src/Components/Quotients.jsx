import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHandPaper,
  FaAsterisk,
  FaHeart,
  FaBinoculars,
  FaAward,
  FaGlassMartiniAlt,
} from "react-icons/fa";

const items = [
  {
    title: "Emotional Quotient (EQ)",
    description:
      "A person’s emotional intelligence, or their capacity to identify, comprehend, regulate, and make good use of both their own emotions and those of others.",
    icon: FaHandPaper,
  },
  {
    title: "Risk Behaviour Quotient (RBG)",
    description:
      "Risk Behaviour Quotient may allude to a statistic or gauge that evaluates a person’s inclination towards taking on risky behaviors.",
    icon: FaAsterisk,
  },
  {
    title: "Mindful Behaviour Quotient (MBG)",
    description:
      "The practice of developing awareness of the present moment, accepting thoughts and feelings without passing judgment.",
    icon: FaHeart,
  },
  {
    title: "Attention & Working Memory",
    description:
      "Attention is the cognitive process of selectively concentrating on a specific aspect of information while ignoring or filtering out others.",
    icon: FaBinoculars,
  },
  {
    title: "Soft skills",
    description:
      "Soft skills, also known as interpersonal or people skills, are important elements which go beyond technical expertise.",
    icon: FaAward,
  },
  {
    title: "Employee welfare",
    description:
      "Employee welfare refers to the well-being, health, safety, and overall quality of life of employees within an organization.",
    icon: FaGlassMartiniAlt,
  },
];

export default function Quotients() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen px-[5%]">
      <h1 className="text-3xl font-bold text-center mb-10 text-primary">
        Our Quotients
      </h1>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer rounded-2xl shadow-lg p-6 border-2 border-primary bg-transparent text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              <div className="flex flex-col items-center text-center md:space-y-4 space-y-2">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary text-white transition-all duration-300 group-hover:bg-white group-hover:text-primary">
                  <Icon size={28} />
                </div>

                <h2 className="font-extrabold text-base fustat">
                  {item.title}
                </h2>

                <p className="text-base font-normal fustat line-clamp-3">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-primary text-white rounded-2xl md:p-20 p-5 max-w-2xl w-[90%] text-center relative"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 text-white font-extrabold  md:text-4xl text-2xl"
              >
                ✕
              </button>

              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-white text-primary mb-4">
                <selected.icon size={28} />
              </div>

              <h2 className="md:text-2xl text-xl  font-extrabold  mb-4">
                {selected.title}
              </h2>

              <p className="">{selected.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
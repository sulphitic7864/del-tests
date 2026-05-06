import React from "react";
import { motion } from "framer-motion";

const data = [
  {
    title: "Test",
    desc: "Take our Test and discover where your current skill level stands. This thoughtfully designed assessment helps you recognize your strengths, identify areas for improvement, and track your overall progress. Whether you are a beginner developing core knowledge or an experienced learner sharpening advanced skills, the test delivers clear and valuable insights. Each section measures practical understanding, critical thinking, and problem-solving abilities. After completion, you will receive a comprehensive evaluation outlining your performance level and offering guidance to help you continue improving and achieve your learning goals with confidence.",
  },
  {
    title: "Analyse",
    desc: "We’ll analyse your test and give you a detailed report about your result. Our evaluation process is designed to provide clear, accurate, and personalized feedback based on your performance. Each answer is carefully reviewed to measure your understanding, strengths, and areas that may need improvement. The final report will highlight your overall skill level, explain your score, and offer practical recommendations for further development. Whether you performed at a beginner, intermediate, or advanced level, the feedback will help guide your next steps. Use this report as a valuable tool to track progress, build confidence, and continue improving your abilities effectively.",
  },
  {
    title: "Polish",
    desc: "Polish your skills with our expert tips and practical advice tailored to your test results. After completing the assessment, you will receive clear guidance focused on improving weaker areas while strengthening what you already do well. Our recommendations are simple, actionable, and designed to fit into your daily learning routine. By applying these strategies consistently, you can correct mistakes, refine techniques, and build greater confidence in your abilities. Continuous improvement is the key to success, and our supportive feedback will help you move forward with clarity, motivation, and a stronger foundation for future growth.",
  },
];

export default function HeroHome() {
  return (
    <div className=" flex items-center justify-center  px-[5%] ">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1  gap-6 max-w-6xl w-full">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            className="bg-[#003343]/60  text-white rounded-2xl md:p-6 p-4 shadow-lg"
          >
            <h2 className="text-[40px]  font-semibold text-center mb-4 fustat">
              {item.title}
            </h2>
            <p className="md:text-lg text-sm font-normal  text-center opacity-90">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
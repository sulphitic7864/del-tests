import { motion } from "framer-motion";
import card4 from "/card4.png";
import card5 from "/card5.png";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function DeltestsHero() {
  return (
    <section className="">
      <div className="flex items-center justify-center mb-12">
        <div className="h-1 bg-primary w-full"></div>
        <h2 className=" bg-primary text-center text-white px-6 whitespace-nowrap  rounded-md tracking-widest md:text-4xl text-xl py-3 font-bold">
          Deltests Designed For
        </h2>
        <div className="h-1 bg-primary w-full"></div>
      </div>

      <div className="space-y-20 px-[5%]">
        <div className="flex justify-between lg:flex-row flex-col gap-10 items-center  ">
          {/* TEXT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            className="lg:w-[40%] w-full"
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center text-center">
              <span className="border border-primary px-10 py-1 rounded-md md:text-4xl text-2xl text-text-color font-semibold">
                Businesses
              </span>
            </div>

            <p className="mt-4 md:text-xl text-sm fustat font-medium  text-text-color leading-relaxed">
              Our solutions are built for organizations that want to make
              smarter people decisions and strengthen their workforce
            </p>

            <ol className="mt-4 md:text-xl text-sm fustat font-medium  text-text-color space-y-3 list-decimal list-inside">
              <li>
                Employee Development support your team’s growth by identifying
                skill gaps and opportunities for improvement. When employees
                develop their abilities, it leads to stronger performance,
                higher efficiency, and better productivity across your
                organization.
              </li>
              <li>
                Hiring & Promotion Decisions recruiting or promoting the right
                person can be challenging. Our assessments help you evaluate
                current competencies, reduce guesswork, and make confident,
                data-driven talent decisions.
              </li>
            </ol>
          </motion.div>

          <motion.div
            className=" lg:w-[60%] w-full md:h-[620px] h-auto"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              src={card4}
              className=" w-full h-full md:object-cover object-contain rounded-2xl "
            />
          </motion.div>
        </div>
        <div className="flex justify-between lg:flex-row flex-col-reverse gap-10 items-center">
          <motion.div
            className=" lg:w-[60%] w-full md:h-[620px] h-auto"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              src={card5}
              className=" w-full h-full md:object-cover object-contain rounded-2xl "
            />
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            className="lg:w-[40%] w-full"
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center text-center">
              <span className="border border-primary px-10 py-1 rounded-md md:text-4xl text-2xl text-text-color font-semibold">
                Individuals
              </span>
            </div>

            <p className="mt-4 md:text-xl text-sm fustat font-medium  text-text-color leading-relaxed">
              Our solutions are designed for individuals who want to better
              understand themselves and make informed future decisions.
              Self-Assessment & Personal Insight Gain a clearer understanding of
              your strengths, abilities, and areas for improvement. Our
              assessments show where you excel and where focused effort can help
              you grow, giving you a strong foundation for self-development.
              Career & Professional Growth Whether entering the job market,
              changing careers, or aiming for advancement, our tools provide
              insights into your current skill level. Use the results to guide
              learning choices, strengthen your profile, and move forward with
              confidence.
            </p>

            
          </motion.div>
        </div>
      </div>
    </section>
  );
}

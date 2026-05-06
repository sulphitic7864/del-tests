import { motion } from "framer-motion";
import aboutbg from "/aboutbg.png";

export default function AboutSection() {
  return (
    <section className="w-full ">
      <section className="relative w-full h-[400px] overflow-hidden">
        <img
          src={aboutbg}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-10 h-full flex items-center max-w-6xl mx-auto px-10">
          <div className="max-w-xl text-center">
            <motion.h2
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl fustat font-bold text-white md:mb-4 mb-2"
            >
              About Us
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="md:text-3xl text-2xl text-white font-normal fustat"
            >
              Deltests sprouted from an experience.
            </motion.p>
          </div>
        </div>
      </section>
      {/* STORY SECTION */}
      <div className=" px-[5%] py-12">
        <motion.h3
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl capitalize fustat font-bold tracking-wide text-black mb-4"
        >
          Story Time!
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-primary font-medium  fustat leading-relaxed 2xl:text-lg md:text-base text-sm"
        >
          <p>
            Back in 2023, there was an incident that occurred in a multinational
            company (MNC) I worked for, where my team leader had to go on a
            leave, so an acting Team leader was chosen within the team itself.
            However, one employee (let’s call her Jane) in particular could not
            digest the fact that someone else younger (Alias, Rose) with fewer
            years of experience and time spent in the company was chosen. This
            led to a lot of miscommunication and hostility towards Rose, coupled
            with a high backlog. Rose started to experience a burnout, hence she
            reached out to the manager where it was all in vain as he refused to
            look into the issue itself. <br /> Weeks later, Rose suffered a
            stroke leading to a short-term memory loss (STM) Without denying the
            fact that Rose had medical complications that led to her stroke; it
            was without a doubt that stress had triggered and worsened her
            condition.
            <br /> After the incident, several questions arouse:
            <br /> Jane felt that the decision of promoting Rose was biased and
            preferential. If the promotion was based on results, would Jane have
            felt and reacted the same way towards Rose?
            <br /> If Rose had better stress tolerance, perhaps she could have
            delayed the inevitable?
            <br /> If the manager had adequate Emotional Intelligence, could
            this scenario have been avoided?
            <br /> All questions led to one solution; soft skills! With the
            necessary soft skills, the repercussions could have been minimized
            and alongside, foster a better workplace culture.
            <br /> If appropriate staff training had been given or promotions
            had been contingent on performance, this occurrence would have been
            one of many that could have been prevented.
            <br /> As such, Deltests emerged; we carefully selected a range of
            criteria that we deemed to be useful in the workplace and developed
            a test. The results obtained can be useful in a plethora of ways
            such as for hiring, promotions in the workplace or simply providing
            Employee Welfare by helping employees grow as individuals and
            improve their soft skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

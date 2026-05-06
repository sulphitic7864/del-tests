import { motion } from "framer-motion";
import aboutbg from "/aboutbg.png";

export default function WhyChooseUs() {
  return (
    <section className="w-full ">
      <div className=" px-[5%] py-12">
        <motion.h3
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl capitalize fustat font-bold tracking-wide text-black mb-4 text-center"
        >
          Why US
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-primary font-medium  fustat leading-relaxed 2xl:text-lg md:text-base text-sm"
        >
          <p>
            The majority of the Top Fortune companies hire based on personality.
            Very often, the wrong person might be hired, especially in the
            management posts which can spiral the whole organizational culture
            and environment. <br /> Let us just build up a scenario where you
            have recently hired a manager or someone of a somewhat managerial or
            leadership position. However, the individual lacks the emotional
            intelligence to cater to its subordinates efficiently and cannot
            prioritize the tasks that need to be done. By the time you figure
            out the issue, an uneasiness in the team will already have taken
            root, this frustration can lead to employees experiencing burnouts
            and eventually a higher labor turnover. To remediate the situation,
            training will have to be provided or as a last resort of firing
            which will prove costly to the organization.
            <br /> At Deltests, we believe that prevention is better than cure,
            hence we provide an intensive test to help evaluate the required
            skills of a candidate to manage a team.
            <br /> We evaluate an individual based on 5 quotients namely:
            (hyperlink to Our quotients page)
            <br />
            <a href="" className="underline">
              Emotional Quotient
            </a>{" "}
            <br />
            <a href="" className="underline">
              Risk Behaviour Quotient (RBQ)
            </a>{" "}
            <br />
            <a href="" className="underline">
              Stress Behaviour Quotient (SBQ)
            </a>{" "}
            <br />
            <a href="" className="underline">
              Mindful Behaviour Quotient (MBQ)
            </a>{" "}
            <br />
            <a href="" className="underline">
              Attention & Working Memory
            </a>
            <br /> While the tests are useful for the hiring process, on the
            other side of the coin, our test can be conducted on employees as
            part of their welfare training program (hyperlink to another page)
            where the organization can help improve the soft skills of its
            employees which will be fruitful for the organization.
            <br /> Our tests are based on extensive research and attested by a
            psychologist. Deltests is not just helpful to businesses; young
            people just starting out in the workforce may utilize it as a way to
            stand out from the crowd and advance both personally and
            professionally.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

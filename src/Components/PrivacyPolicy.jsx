import { motion } from "framer-motion";
import { useState, useRef } from "react";

const sections = [
  {
    title: "Information We Collect",
    content: (
      <>
        <p>
          <strong>1. Personal Information</strong>
        </p>
        <p>
          We may collect the following personal information when you register
          for or use our Services:
        </p>
        <ul className="list-disc ml-5">
          <li>Name</li>
          <li>Email address</li>
          <li>Mailing address</li>
          <li>Phone number</li>
          <li>Company name</li>
          <li>Job title</li>
        </ul>

        <p className="mt-3">
          <strong>2. Usage Data</strong>
        </p>
        <ul className="list-disc ml-5">
          <li>IP address</li>
          <li>Browser type</li>
          <li>Pages visited</li>
          <li>Time spent</li>
        </ul>

        <p className="mt-3">
          <strong>3 Cookies and Tracking Technologies</strong>
        </p>

        <p className="mt-0">
          We use cookies and similar tracking technologies to track activity on
          our Services and hold certain information. You can control the use of
          cookies at the individual browser level.
        </p>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect for the following purposes:</p>
        <ul className="list-disc ml-5">
          <li>To provide, operate, and maintain our Services</li>
          <li>To improve, personalize, and expand our Services</li>
          <li>To understand and analyze how you use our Services</li>
          <li>To develop new products, services, and features</li>
        </ul>
      </>
    ),
  },
  {
    title: "Subscription and Payment",
    content: (
      <>
        <p>
          <strong>1 Subscription Plans</strong>
        </p>
        <p>
          We offer various subscription plans. You agree to pay the subscription
          fees and any other charges incurred in connection with your account.
        </p>

        <p className="mt-3">
          <strong>2 Billing</strong>
        </p>
        <p>
          You will provide a valid payment method, and we will charge your
          payment method on a recurring basis based on your subscription plan.
          All fees are non-refundable except as required by law.
        </p>

        <p className="mt-3">
          <strong>3 Changes to Fees</strong>
        </p>

        <p className="mt-0">
          We may change the subscription fees for our Services at any time. Any
          changes will be effective upon your next billing cycle with prior
          notice to you.
        </p>
      </>
    ),
  },
  {
    title: "Account Registration",
    content: (
      <>
        <p>
          To use our Services, you must create an account by providing accurate
          and complete information. You are responsible for maintaining the
          confidentiality of your account and password and for all activities
          that occur under your account.
        </p>
      </>
    ),
  },
  {
    title: "Use of Services",
    content: (
      <>
        <p>
          <strong>1 License</strong>
        </p>
        <p>
          We grant you a limited, non-exclusive, non-transferable, and revocable
          license to use our Services for your internal business purposes,
          subject to these Terms.
        </p>

        <p className="mt-3">
          <strong>2 Restrictions</strong>
        </p>
        <p>You agree not to:</p>
        <ul className="list-disc ml-5">
          <li>Use the Services for any unlawful purpose</li>
          <li>Reverse engineer, decompile, or disassemble the Services</li>
          <li>Copy, modify, or create derivative works of the Services</li>
          <li>Share your account or access credentials with others</li>
        </ul>
      </>
    ),
  },
  {
    title: "Intellectual Property",
    content: (
      <>
        <p>
          All intellectual property rights in the Services are owned by Verba
          Ltd or our licensors. You do not acquire any ownership rights by using
          the Services.
        </p>
      </>
    ),
  },
  {
    title: "Termination",
    content: (
      <>
        <p>
          <strong>1 Termination by You</strong>
        </p>
        <p>
          You may cancel your subscription at any time through your account
          settings. Your cancellation will take effect at the end of your
          current billing period.
        </p>

        <p className="mt-3">
          <strong>2 Termination by Us</strong>
        </p>
        <p>
          We may suspend or terminate your access to the Services if you violate
          these Terms or if we determine it is necessary to protect the security
          or integrity of our Services.
        </p>
      </>
    ),
  },
  {
    title: "Disclaimers and Limitation of Liability",
    content: (
      <>
        <p>
          <strong>1 Disclaimers</strong>
        </p>
        <p>
          Our Services are provided "as is" and "as available" without
          warranties of any kind, either express or implied.
        </p>

        <p className="mt-3">
          <strong>2 Limitation of Liability</strong>
        </p>
        <p>
          To the maximum extent permitted by law, Verba Ltd shall not be liable
          for any indirect, incidental, special, consequential, or punitive
          damages or any loss of profits or revenues, whether incurred directly
          or indirectly, or any loss of data, use, goodwill, or other intangible
          losses resulting from:
        </p>
        <ul className="list-disc ml-5">
          <li>Your use or inability to use the Services</li>
          <li>
            Any unauthorized access to or use of our servers and/or any personal
            information stored therein
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Governing Law",
    content: (
      <>
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of Mauritius without regard to its conflict of law principles.
        </p>
      </>
    ),
  },
  {
    title: "Changes to Terms",
    content: (
      <>
        <p>
          We may update these Terms from time to time. We will notify you of any
          changes by posting the new Terms on our website. Your continued use of
          the Services after any changes indicates your acceptance of the new
          Terms.
        </p>
      </>
    ),
  },
  {
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have any questions about these Terms, please contact us at
          info.verbaltd@gmail.com.
        </p>
      </>
    ),
  },
];
export default function PrivacyPolicy() {
  const [active, setActive] = useState(0);
  const contentRef = useRef(null);

  return (
    <div className="flex flex-col md:flex-row p-[5%] gap-10">
      {/* Sidebar */}
      <div className="md:w-1/3 relative">
        {/* Vertical Line */}
        <div className="absolute left-0 top-0 h-full w-1 bg-gray-300 rounded-lg"></div>

        <ul className="ml-4 space-y-1 text-sm">
          {sections.map((item, index) => (
            <li
              key={index}
              onClick={() => {
                setActive(index);

                if (window.innerWidth < 768) {
                  contentRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className={`relative cursor-pointer px-3 py-2 transition
                ${
                  active === index
                    ? "bg-blue-50 text-black font-medium"
                    : "text-black hover:bg-gray-100"
                }`}
            >
              {/* Active Blue Indicator */}
              {active === index && (
                <span className="absolute -left-4 top-0 h-full w-1 bg-primary rounded-lg"></span>
              )}

              {item.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Content */}
      <div ref={contentRef} className="md:w-2/3">
        {/* <div className="md:w-2/3"> */}
        {/* Title */}
        <h2 className="  text-lg text-black fustat   capitalize font-bold mb-4">
          {sections[active].title}
        </h2>

        {/* Blue Border Box */}
        <div className="border-2 border-blue-400 p-4 leading-relaxed text-black  md:text-base text-sm fustat font-normal space-y-3 rounded-lg">
          {sections[active].content}
        </div>
      </div>
    </div>
  );
}

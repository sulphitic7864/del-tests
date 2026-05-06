import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import * as countries from "countries-list";
import Select from "react-select";

const inputStyles =
  "w-full p-3 rounded-lg bg-white text-sm text-black placeholder:text-black";

const InputField = ({ label, required, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm text-white font-medium">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
  </div>
);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    phone: "",
    countryName: "",
    user_purpose: "",
    message: "",
  });

  const [countryOptions, setCountryOptions] = useState([]);

  useEffect(() => {
    setCountryOptions(
      Object.entries(countries.countries).map(([code, { name }]) => ({
        value: name,
        label: name,
      })),
    );
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleCountryChange = (selectedOption) => {
    setFormData((prev) => ({
      ...prev,
      countryName: selectedOption?.value || "",
    }));
  };

  const [fontSize, setFontSize] = useState("14px");

  useEffect(() => {
    const updateFontSize = () => {
      if (window.innerWidth < 640) {
        setFontSize("12px");
      } else if (window.innerWidth < 1024) {
        setFontSize("14px");
      } else {
        setFontSize("14px");
      }
    };

    updateFontSize();
    window.addEventListener("resize", updateFontSize);

    return () => window.removeEventListener("resize", updateFontSize);
  }, []);

  return (
    <div className="pt-12">
      <h2 className="md:text-4xl text-2xl font-bold text-center text-black">
        Contact Us
      </h2>
      <div className="grid lg:grid-cols-2 grid-cols-1 xl:gap-10 gap-5 items-center p-[5%] max-w-6xl mx-auto">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="md:text-4xl text-2xl font-bold text-black">
            <span className="font-extrabold">Connect</span> With Our{" "}
            <br className="lg:block hidden" /> Team Of Expert
          </h2>

          <p className="text-black max-w-md font-normal md:text-lg text-base fustat">
            Contact our team of excellence-driven experts today to bring your
            project to life.
          </p>

          <div className="space-y-4 text-black fustat font-semibold text-base">
            <div className="flex items-center gap-3">
              <FaPhoneAlt />
              <p>713.953.5200</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope />
              <p>lja@lja.com</p>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt />
              <p>See our Location</p>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-800 rounded-2xl xl:p-8 md:p-6 p-5 shadow-xl text-white"
        >
          <p className="text-sm text-center mb-6">
            Kindly fill in the contact form and we will contact you ASAP.
          </p>

          <form className="space-y-4">
            {/* Name + Email */}
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
              <InputField label="Full Name" required>
                <input
                  type="text"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleInputChange}
                  placeholder="Enter Full Name"
                  className={inputStyles}
                />
              </InputField>

              <InputField label="Email" required>
                <input
                  type="email"
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleInputChange}
                  placeholder="Enter Email Address"
                  className={inputStyles}
                />
              </InputField>
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
              <InputField label="Select Country" required>
                <Select
                  className="react-select-container"
                  classNamePrefix="react-select"
                  options={countryOptions}
                  value={
                    formData.countryName
                      ? {
                          value: formData.countryName,
                          label: formData.countryName,
                        }
                      : null
                  }
                  onChange={handleCountryChange}
                  placeholder="Select Your Country"
                  styles={{
                    control: (base) => ({
                      ...base,
                      fontSize: fontSize,
                      borderRadius: "8px",
                      padding: "4px",
                      backgroundColor: "white",
                      color: "black",
                    }),

                    singleValue: (base) => ({
                      ...base,
                      color: "black",
                      fontSize: fontSize,
                    }),

                    placeholder: (base) => ({
                      ...base,
                      color: "black",
                      fontSize: fontSize,
                    }),

                    menu: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                    menuList: (base) => ({
                      ...base,
                      maxHeight: "200px",
                      overflowY: "auto",
                    }),

                    option: (base, state) => ({
                      ...base,
                      color: "black",
                      backgroundColor: state.isFocused ? "#f1f5f9" : "white",
                      cursor: "pointer",
                      fontSize: fontSize,
                    }),
                  }}
                />
              </InputField>

              <InputField label="Phone Number" required>
                <div className="bg-white text-black rounded-lg">
                  <PhoneInput
                    country={"us"}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputStyle={{
                      width: "100%",
                      border: "none",
                      height: "44px",
                      borderRadius: "0.5rem",
                    }}
                  />
                </div>
              </InputField>
            </div>

            <InputField label="Purpose" required>
              <input
                type="text"
                name="user_purpose"
                value={formData.user_purpose}
                onChange={handleInputChange}
                placeholder="Enter Purpose"
                className={inputStyles}
              />
            </InputField>

            <InputField label="Message" required>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Enter Your Message"
                rows="4"
                className={inputStyles}
              ></textarea>
            </InputField>
            <button
              type="submit"
              className="w-full  bg-secondary hover:bg-blue-400 text-black font-semibold py-3 px-20 rounded-xl transition"
            >
              Send Now
            </button>
          </form>
        </motion.div>
      </div>

      <style jsx>{`
        input:-webkit-autofill,
        textarea:-webkit-autofill,
        select:-webkit-autofill {
          -webkit-box-shadow: 0 0 0px 1000px white inset !important;
          -webkit-text-fill-color: black !important;
        }
      `}</style>
    </div>
  );
}

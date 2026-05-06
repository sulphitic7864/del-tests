import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import * as countries from "countries-list";
import Select from "react-select";
import { Link } from "react-router-dom";
import moment from "moment-timezone";
import ISO6391 from "iso-639-1";
import { useSignup } from "../hooks/useSignup";

const inputStyles =
  "w-full p-3 rounded-lg bg-white text-sm text-black placeholder:text-black";

const InputField = ({ label, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm text-white font-medium">{label}</label>
    {children}
  </div>
);

export default function Registration() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    companyName: "",
    countryName: "",
    phone: "",
    language: "",
    timezone: "",
  });

  const [countryOptions, setCountryOptions] = useState([]);
  const [languageOptions, setLanguageOptions] = useState([]);
  const [timeZoneOptions, setTimeZoneOptions] = useState([]);

  useEffect(() => {
    setCountryOptions(
      Object.entries(countries.countries).map(([code, { name }]) => ({
        value: name,
        label: name,
      })),
    );

    // Languages
    setLanguageOptions(
      ISO6391.getAllNames().map((lang) => ({
        value: lang,
        label: lang,
      })),
    );

    // Timezones
    setTimeZoneOptions(
      moment.tz.names().map((zone) => {
        const offset = moment.tz(zone).utcOffset();
        const sign = offset >= 0 ? "+" : "-";
        const hours = String(Math.floor(Math.abs(offset) / 60)).padStart(
          2,
          "0",
        );
        const minutes = String(Math.abs(offset) % 60).padStart(2, "0");

        return {
          value: zone,
          label: `${zone} (GMT${sign}${hours}:${minutes})`,
        };
      }),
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

  const handleSelectChange = (field) => (selectedOption) => {
    setFormData((prev) => ({
      ...prev,
      [field]: selectedOption?.value || "",
    }));
  };

  return (
    <div className="py-32 flex items-center justify-center">
      <div className="grid lg:grid-cols-2 grid-cols-1 max-w-6xl w-[90%] rounded-2xl  shadow-2xl">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex bg-white items-center justify-center rounded-l-2xl"
        >
          <img src="/loginbg.png" alt="" className="h-full object-contain" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-800 xl:p-8 md:p-6 p-5 shadow-xl text-white rounded-r-2xl lg:rounded-l-none  rounded-l-2xl"
        >
          <h2 className="md:text-4xl text-xl font-semibold mb-1 text-center">
            Welcome To DelTest
          </h2>

          <p className="text-sm mb-6 text-center">Sign in to your account</p>

          <form className="space-y-4 ">
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="First Name">
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter First Name"
                  className={inputStyles}
                />
              </InputField>

              <InputField label="Last Name">
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter Last Name"
                  className={inputStyles}
                />
              </InputField>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="User Name">
                <input
                  name="userName"
                  value={formData.userName}
                  onChange={handleInputChange}
                  placeholder="Enter User Name"
                  className={inputStyles}
                />
              </InputField>

              <InputField label="Email">
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter Email"
                  className={inputStyles}
                />
              </InputField>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Password">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter Password"
                  className={inputStyles}
                />
              </InputField>

              <InputField label="Company Name">
                <input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Enter Company Name"
                  className={inputStyles}
                />
              </InputField>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Select Language">
                <Select
                  className="react-select-container"
                  classNamePrefix="react-select"
                  options={languageOptions}
                  value={
                    formData.language
                      ? {
                          value: formData.language,
                          label: formData.language,
                        }
                      : null
                  }
                  onChange={handleSelectChange("language")}
                  placeholder="Select Language"
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderRadius: "8px",
                      backgroundColor: "white",
                      color: "black",
                      fontSize: "14px",
                      height: "44px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    menu: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                    option: (base, state) => ({
                      ...base,
                      color: "black",
                      backgroundColor: state.isFocused ? "#f1f5f9" : "white",
                    }),
                  }}
                />
              </InputField>

              <InputField label="Select Timezone">
                <Select
                  className="react-select-container"
                  classNamePrefix="react-select"
                  options={timeZoneOptions}
                  value={
                    formData.timezone
                      ? {
                          value: formData.timezone,
                          label: formData.timezone,
                        }
                      : null
                  }
                  onChange={handleSelectChange("timezone")}
                  placeholder="Select Timezone"
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderRadius: "8px",
                      backgroundColor: "white",
                      color: "black",
                      fontSize: "14px",
                      height: "44px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    menu: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                    option: (base, state) => ({
                      ...base,
                      color: "black",
                      backgroundColor: state.isFocused ? "#f1f5f9" : "white",
                    }),
                  }}
                />
              </InputField>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Select Country">
                <Select
                  className="react-select-container "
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
                  placeholder="Select Country"
                  menuPortalTarget={document.body} // ✅ IMPORTANT
                  menuPosition="fixed"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderRadius: "8px",
                      backgroundColor: "white",
                      color: "black",
                      fontSize: "14px",
                      height: "44px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "black",
                    }),
                    menu: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                    option: (base, state) => ({
                      ...base,
                      color: "black",
                      backgroundColor: state.isFocused ? "#f1f5f9" : "white",
                    }),
                  }}
                />
              </InputField>

              <InputField label="Phone Number">
                <div className="     bg-white text-black rounded-lg">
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

            <button
              type="submit"
              className="w-full bg-secondary hover:bg-blue-400 text-black font-semibold py-3 rounded-xl transition"
            >
              Registration
            </button>

            <p className="text-center text-sm text-gray-300">
              Already have an account?{" "}
              <Link to="/login" className="underline">
                Login
              </Link>
            </p>
          </form>
        </motion.div>
      </div>

      {/* SAME autofill fix */}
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

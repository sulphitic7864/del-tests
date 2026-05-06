import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link, NavLink } from "react-router-dom";
import webLogo from "/webLogo.png";
import { useAuthContext } from "../hooks/useAuthContext";
import { useLogout } from "../hooks/useLogout";

export default function Navbar() {
  const { user } = useAuthContext();
  const { logout } = useLogout();

  const [isOpen, setIsOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

  const logoVariants = {
    hidden: { x: -80, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const menuVariants = {
    hidden: { y: -40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
    },
  };

  const mobileVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { y: -100, opacity: 0 },
  };

  const routes = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Quotients", path: "/faqs" },
    { name: "Contact Us", path: "/contact" },
    { name: "Privacy and Policy", path: "/privacyPolicy" },
  ];

  return (
    <motion.nav
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      className="flex items-center justify-between w-full md:px-6 px-3 md:py-4 py-3 fixed top-0 left-0 z-50 shadow-md bg-primary"
    >
      <motion.div variants={logoVariants}>
        <Link to="/">
          <img src={webLogo} alt="Logo" className="md:w-40 w-24" />
        </Link>
      </motion.div>

      <ul className="hidden lg:flex items-center xl:space-x-8 space-x-6 text-white capitalize">
        {routes.map((route, index) =>
          route.name === "Our Quotients" ? (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setIsSubMenuOpen(true)}
              onMouseLeave={() => setIsSubMenuOpen(false)}
            >
              <span className="cursor-pointer">{route.name}</span>

              <AnimatePresence>
                {isSubMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-0 mt-3 w-[220px] bg-white/95 backdrop-blur-md text-black rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                  >
                    <NavLink
                      to="/faqs"
                      className={({ isActive }) =>
                        `block px-5 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-secondary text-primary"
                            : "hover:bg-secondary hover:text-primary"
                        }`
                      }
                    >
                      Our Quotients
                    </NavLink>

                    <NavLink
                      to="/whyUs"
                      className={({ isActive }) =>
                        `block px-5 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-secondary text-primary"
                            : "hover:bg-secondary hover:text-primary"
                        }`
                      }
                    >
                      Why Us
                    </NavLink>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <li key={index} className="relative group">
              <NavLink
                to={route.path}
                className={({ isActive }) =>
                  `transition-all ${
                    isActive ? "font-bold" : "hover:text-secondary"
                  }`
                }
              >
                {route.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </NavLink>
            </li>
          ),
        )}

        {user && (
          <li className="relative group">
            <NavLink to="/dashboard/users">Dashboard</NavLink>
          </li>
        )}
      </ul>

      <div className="flex items-center gap-3">
        {user ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="hidden md:flex bg-[#8b5252] text-black px-6 py-2 rounded-xl"
          >
            Logout
          </motion.button>
        ) : (
          <>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="/login"
                className="hidden lg:flex bg-white text-black px-10 py-2 rounded-xl"
              >
                Login
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="/regi"
                className="hidden lg:flex bg-white text-black px-10 py-2 rounded-xl"
              >
                Sign up
              </Link>
            </motion.div>
          </>
        )}

        <button
          className="lg:hidden text-3xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white shadow-md lg:hidden"
          >
            <ul className="flex flex-col items-center py-6 space-y-4 text-black">
              {routes.map((route, index) =>
                route.name === "Our Quotients" ? (
                  <div key={index}>
                    <span
                      onClick={() => setIsSubMenuOpen((prev) => !prev)}
                      className="cursor-pointer"
                    >
                      {route.name}
                    </span>

                    <AnimatePresence>
                      {isSubMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="bg-gray-100 mt-2 rounded overflow-hidden"
                        >
                          <NavLink
                            to="/faqs"
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                              `block px-4 py-2 text-sm font-medium transition ${
                                isActive
                                  ? "bg-secondary text-primary"
                                  : "hover:bg-secondary hover:text-primary"
                              }`
                            }
                          >
                            Our Quotients
                          </NavLink>

                          <NavLink
                            to="/whyUs"
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                              `block px-4 py-2 text-sm font-medium transition ${
                                isActive
                                  ? "bg-secondary text-primary"
                                  : "hover:bg-secondary hover:text-primary"
                              }`
                            }
                          >
                            Why Us
                          </NavLink>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={index}
                    to={route.path}
                    onClick={() => setIsOpen(false)}
                  >
                    {route.name}
                  </Link>
                ),
              )}

              {user && (
                <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                  Dashboard
                </Link>
              )}

              {user ? (
                <button
                  onClick={logout}
                  className="bg-[#8b5252] text-black px-6 py-2 rounded-xl"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    className="bg-primary w-auto rounded-lg py-2 text-center text-white px-20"
                    to="/login"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    className="bg-primary w-auto rounded-lg py-2 text-center text-white px-20"
                    to="/regi"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

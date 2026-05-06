import { useState } from "react";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useLogin();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    const response = await login(email, password);
    if (response) {
      alert(response);
      setEmail("");
      setPassword("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center lg:mt-10 mt-12 justify-center bg-[#BFD8F4] p-4"
    >
      <div className="flex w-full max-w-5xl rounded-xl overflow-hidden shadow-2xl">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex w-1/2 bg-white items-center justify-center"
        >
          <img
            src="/loginbg.png"
            alt="illustration"
            className="max-w-full h-full"
          />
        </motion.div>

        <motion.div
          initial={{ x: 80, opacity: 0, scale: 0.95 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-primary md:px-8 px-5 md:py-16 py-10 text-white"
        >
          <h2 className="md:text-4xl text-xl font-semibold mb-1 text-center">
            Welcome To DelTest
          </h2>
          <p className="text-sm text-white mb-6 text-center">
            Sign in to your account
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <motion.input
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-md bg-white text-black text-sm"
            />

            <motion.input
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-md bg-white text-black text-sm"
            />

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-white rounded-md text-black text-sm"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FiEye /> : <FiEyeOff />}
              </button>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-secondary text-black py-2 rounded-md font-medium hover:bg-blue-300 transition"
            >
              Login
            </motion.button>

            <p className="text-xs text-gray-300 text-center mt-4">
              Does not have any account?{" "}
              <Link to="/regi" className="underline">
                Sign up
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Login;

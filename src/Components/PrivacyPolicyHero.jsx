import React from 'react'
import { motion } from "framer-motion";

function PrivacyPolicyHero() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className=""
      >
        <div className="bg-[#98BADF] text-center flex items-center flex-col justify-center h-52 w-full">
          <h1 className="md:text-4xl text-2xl capitalize font-semibold text-primary">
            Privacy & Policy
          </h1>
          <p className="2xl:text-3xl text-xl  fustat font-medium  text-[#5D636C] mt-2">
            How DelTests handles your data
          </p>
          <p className="2xl:text-2xl text-base fustat text-[#5D636C] mt-1">
            Updated February 18, 2026
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default PrivacyPolicyHero

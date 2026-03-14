"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { PartyPopper } from "lucide-react";

export default function ResultPage() {
  const params = useSearchParams();
  const score = params.get("score");

  return (
    <div className="flex flex-col items-center justify-center h-screen">

      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-6"
      >
           <PartyPopper size={40} className="text-purple-600" />  

  </motion.h1>
        {/* <h1 className="text-4xl font-bold mb-3">
      Quiz Finished
        </h1> */}
    

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl mb-6 font-bold"
      >
        Your Score: {score}
      </motion.div>

      <Link
        href="/"
        className="bg-purple-500 text-white px-6 py-3 rounded"
      >
        Restart Quiz
      </Link>
    </div>
  );
}
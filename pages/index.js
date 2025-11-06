import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-10 mt-16 bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-100">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold mb-4 text-gray-900 tracking-tight"
      >
        Amira Mahmoud Atef
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-2xl font-semibold mb-6 text-indigo-700"
      >
        Staff Engineer | Frontend & Mobile Architect
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg text-gray-600 leading-relaxed mb-8"
      >
        I design and build scalable, high-performance web and mobile systems for{' '}
        <span className="font-semibold text-gray-900">
          SaaS, fintech, and enterprise
        </span>{' '}
        clients. Specialized in{' '}
        <span className="font-semibold text-gray-900">
          React, Next.js, React Native, TypeScript, Node.js, and Cloud
          Architecture
        </span>{' '}
        (AWS Amplify, CI/CD, Stripe API).
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-wrap gap-4"
      >
        <Link
          href="/projects"
          className="px-6 py-3 rounded-md bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition duration-300"
        >
          View Projects
        </Link>
        <Link
          href="/about"
          className="px-6 py-3 rounded-md border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition duration-300"
        >
          About Me
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-md border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition duration-300"
        >
          Contact
        </Link>
      </motion.div>
    </main>
  );
}

import { motion } from 'framer-motion';

export default function Contact() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay },
    }),
  };

  return (
    <main className="max-w-4xl mx-auto p-10 text-gray-800">
      {/* Title */}
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-4xl font-extrabold mb-6 border-b-2 border-indigo-100 pb-3 text-indigo-700"
      >
        Contact Me
      </motion.h1>

      {/* Intro Text */}
      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.2}
        variants={fadeUp}
        className="mb-8 text-lg leading-relaxed"
      >
        I’d love to connect! Feel free to reach out through any of the channels
        below.
      </motion.p>

      {/* Contact Details */}
      <motion.ul
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="space-y-4 text-lg"
      >
        <motion.li variants={fadeUp} whileHover={{ x: 5 }}>
          📧 <span className="font-semibold">Email:</span>{' '}
          <a
            href="mailto:amiramahmoudatef@gmail.com"
            className="text-indigo-600 hover:underline font-medium"
          >
            amiramahmoudatef@gmail.com
          </a>
        </motion.li>

        <motion.li variants={fadeUp} whileHover={{ x: 5 }}>
          📱 <span className="font-semibold">Phone (Primary):</span>{' '}
          <a
            href="tel:+201118937301"
            className="text-indigo-600 hover:underline font-medium"
          >
            +20 111 893 7301
          </a>
        </motion.li>

        <motion.li variants={fadeUp} whileHover={{ x: 5 }}>
          📞 <span className="font-semibold">Phone (Secondary):</span>{' '}
          <a
            href="tel:+201020438126"
            className="text-indigo-600 hover:underline font-medium"
          >
            +20 102 043 8126
          </a>
        </motion.li>

        <motion.li variants={fadeUp} whileHover={{ x: 5 }}>
          🔗 <span className="font-semibold">LinkedIn:</span>{' '}
          <a
            href="https://linkedin.com/in/amira-atef-7a90a5156"
            className="text-indigo-600 hover:underline font-medium"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/amira-atef-7a90a5156
          </a>
        </motion.li>
      </motion.ul>
    </main>
  );
}

import { motion } from 'framer-motion';

export default function About() {
  // Reusable fade-up animation variant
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
      {/* 🔹 Title */}
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-4xl font-extrabold mb-6 border-b-2 border-indigo-100 pb-3 text-indigo-700"
      >
        About Me
      </motion.h1>

      {/* 🔹 Paragraphs */}
      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.2}
        variants={fadeUp}
        className="mb-4 text-lg leading-relaxed"
      >
        I’m a <strong>Staff Engineer</strong> specializing in{' '}
        <strong>Frontend & Mobile Architecture</strong>, with over{' '}
        <strong>9 years</strong> of experience building{' '}
        <strong>SaaS, fintech, and enterprise</strong> platforms.
      </motion.p>

      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.3}
        variants={fadeUp}
        className="mb-4 text-lg leading-relaxed"
      >
        My expertise includes{' '}
        <strong>
          React 19, Next.js 15, React Native, TypeScript, and Node.js
        </strong>
        , delivering secure, scalable, and high-performance applications across
        web and mobile ecosystems.
      </motion.p>

      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.4}
        variants={fadeUp}
        className="mb-4 text-lg leading-relaxed"
      >
        I lead cross-functional teams, architect <strong>microfrontend</strong>{' '}
        and <strong>microservices</strong> systems, and integrate{' '}
        <strong>Stripe billing</strong> and <strong>CI/CD pipelines</strong> to
        enhance reliability and time to market.
      </motion.p>

      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.5}
        variants={fadeUp}
        className="text-lg leading-relaxed mb-10"
      >
        I believe in elegant, maintainable code, strong developer mentorship,
        and building digital experiences that are both impactful and delightful.
      </motion.p>

      {/* 🔹 Contact Info Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        custom={0.6}
        variants={fadeUp}
        className="pt-6 border-t border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">
          Get in Touch
        </h2>
        <ul className="space-y-2 text-lg">
          <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
            📧{' '}
            <a
              href="mailto:amiramahmoudatef@gmail.com"
              className="text-indigo-600 hover:underline font-medium"
            >
              amiramahmoudatef@gmail.com
            </a>
          </motion.li>

          <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
            📱{' '}
            <a
              href="tel:+201118937301"
              className="text-indigo-600 hover:underline font-medium"
            >
              +20 111 893 7301
            </a>
          </motion.li>

          <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
            📱{' '}
            <a
              href="tel:+201020438126"
              className="text-indigo-600 hover:underline font-medium"
            >
              +20 102 043 8126
            </a>
          </motion.li>

          <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
            🔗{' '}
            <a
              href="https://linkedin.com/in/amira-atef-7a90a5156"
              className="text-indigo-600 hover:underline font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/amira-atef-7a90a5156
            </a>
          </motion.li>
        </ul>
      </motion.div>
    </main>
  );
}

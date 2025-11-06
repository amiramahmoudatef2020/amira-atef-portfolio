import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    // 🧭 Featured
    {
      name: 'Mazeed Paid Plan (SaaS Platform)',
      description:
        'Financial management SaaS built for SMEs, automating accounting, tax compliance, and subscription billing. Architected full-stack system integrating Stripe API, UAE VAT compliance, and multilingual support (AR/EN). Deployed with Next.js 15, React 19, and AWS Amplify CI/CD achieving 99.9% reliability and 30% faster activation.',
      link: 'https://mazeed.cloud/register-paid?cycle=Monthly&price_ID=price_1S7ALTRs41NLTwvnJhWSpDwg&promocode=rrr&plan_name=plan_a',
    },

    // 🌐 Web Apps
    {
      name: 'Entopia (Web)',
      description:
        'Gamified blockchain hub where users complete quests, engage with partners, and integrate wallets to earn rewards. Built with React, Next.js, Tailwind CSS, and microfrontend architecture.',
      link: 'https://entopia.entity.global/',
    },
    {
      name: 'Viulive (Web)',
      description:
        'Live streaming platform enabling creators and audiences to connect via high-quality video, chat, and interactive tools. Built with React, Next.js, and microfrontend architecture.',
      link: 'https://viulive.com',
    },
    {
      name: 'Eshop (Web)',
      description:
        'E-commerce platform for Ooredoo, offering product browsing, purchasing, and delivery tracking. Improved conversion by 60% through component redesign and UI optimization.',
      link: 'https://sit.ooredoo.qa/eshop',
    },
    {
      name: 'Recharge (Web)',
      description:
        'Mobile recharge web app with enhanced UX and PWA optimizations, increasing engagement by 50%.',
      link: 'https://www.ooredoo.qa/recharge/home',
    },
    {
      name: 'Shahry (Web)',
      description:
        'Postpaid plan management platform allowing users to view, upgrade, and manage Ooredoo mobile plans.',
      link: 'https://www.ooredoo.qa/web/en/postpaid-plans/shahry/',
    },
    {
      name: 'Nojoom (Web)',
      description:
        'Ooredoo customer loyalty platform enabling users to earn and redeem points with various partners.',
      link: 'https://www.ooredoo.qa/web/en/nojoom/',
    },
    {
      name: 'SelfCare (Web)',
      description:
        'Self-service platform enabling customers to manage bills, payments, and subscriptions online.',
      link: 'https://www.ooredoo.qa/selfcare/#/ePayment/en',
    },

    // 📱 Mobile Apps
    {
      name: 'Viulive (Mobile – Android)',
      description:
        'Cross-platform live streaming mobile app developed with React Native, featuring low-latency streaming, real-time chat, and interactive features.',
      link: 'https://play.google.com/store/apps/details?id=com.millennium.vumemobile&hl=en',
    },
    {
      name: 'Viulive (Mobile – iOS)',
      description:
        'iOS version of Viulive mobile app with identical streaming and interactive capabilities, optimized for iOS devices.',
      link: 'https://apps.apple.com/tt/app/go-live-stream-studio-viulive/id1493243242?ign-mpt=uo%3D2',
    },
    {
      name: 'Fan ID (Mobile)',
      description:
        'Mobile application for managing fan identification during events, built for scalability and ease of use.',
      link: 'https://play.google.com/store/apps/details?id=qa.ooredoo.android',
    },
  ];

  return (
    <main className="max-w-5xl mx-auto p-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-extrabold mb-8 text-indigo-700 border-b-2 border-indigo-100 pb-3"
      >
        Projects
      </motion.h1>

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
        className="space-y-6"
      >
        {projects.map(({ name, description, link }) => (
          <motion.li
            key={name}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            className="border border-gray-200 p-6 rounded-2xl bg-white hover:shadow-lg transition"
          >
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-semibold text-indigo-600 hover:underline"
            >
              {name}
            </a>
            <p className="mt-2 text-gray-700 leading-relaxed">{description}</p>
          </motion.li>
        ))}
      </motion.ul>
    </main>
  );
}

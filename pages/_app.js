import Head from "next/head";
import { EMAIL, GITHUB, LINKEDIN, NAME, ROLE, SITE_URL } from "../data/site";
import "../styles/globals.css";

const title = `${NAME} | ${ROLE} · Staff & Lead Frontend (Web & Mobile)`;
const description =
  "Senior Full Stack Engineer with Staff- and Lead-level frontend experience across web and mobile: React, Next.js, TypeScript, React Native, Node.js, Micro Frontend architecture, team leadership and technical product ownership. Case studies and open to remote roles.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  jobTitle: ROLE,
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ain Shams University" },
  sameAs: [LINKEDIN, GITHUB],
  knowsAbout: ["Full Stack Development", "React", "Next.js", "TypeScript", "React Native", "Node.js", "Micro Frontends", "Frontend Architecture", "Technical Leadership", "Technical Product Ownership"],
};

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta name="theme-color" content="#111318" />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={SITE_URL} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111318'/%3E%3Ctext x='50%25' y='56%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-weight='800' font-size='26' fill='%23f6f4ef'%3EAA%3C/text%3E%3C/svg%3E"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

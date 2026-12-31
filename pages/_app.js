import Head from "next/head";
import { EMAIL, FOUNDER_ROLE, GITHUB, HEADLINE, LINKEDIN, NAME, ROLE, SITE_URL } from "../data/site";
import "../styles/globals.css";

const title = `${NAME} | ${HEADLINE.replace(" | ", " · ")}`;
const description =
  "Senior Full Stack Engineer with 9+ years of experience and Staff- and Lead-level frontend leadership. Co-Founder & CPTO of Lamma, an early-stage engineering delivery intelligence venture. Case studies in React, Next.js, TypeScript, React Native and Node.js.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  jobTitle: [ROLE, `${FOUNDER_ROLE}, Lamma`],
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ain Shams University" },
  sameAs: [LINKEDIN, GITHUB],
  knowsAbout: ["Full Stack Development", "React", "Next.js", "TypeScript", "React Native", "Node.js", "Micro Frontends", "Frontend Architecture", "Technical Leadership", "Technical Product Ownership", "Product Strategy"],
};

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta key="description" name="description" content={description} />
        <meta name="theme-color" content="#111318" />
        <link key="canonical" rel="canonical" href={SITE_URL} />
        <meta key="og:type" property="og:type" content="profile" />
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={description} />
        <meta key="og:url" property="og:url" content={SITE_URL} />
        <meta key="twitter:card" name="twitter:card" content="summary" />
        <meta key="twitter:title" name="twitter:title" content={title} />
        <meta key="twitter:description" name="twitter:description" content={description} />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111318'/%3E%3Ctext x='50%25' y='56%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-weight='800' font-size='26' fill='%23f6f4ef'%3EAA%3C/text%3E%3C/svg%3E"
        />
        <script key="schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

import Approach from "../components/Approach";
import CaseStudies from "../components/CaseStudies";
import Experience from "../components/Experience";
import FeaturedCase from "../components/FeaturedCase";
import FeaturedLamma from "../components/FeaturedLamma";
import Hero from "../components/Hero";
import Layout from "../components/Layout";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <Layout skipTo="#lamma">
      <Hero />
      <FeaturedLamma />
      <Approach />
      <CaseStudies />
      <FeaturedCase />
      <Experience />
      <Skills />
    </Layout>
  );
}

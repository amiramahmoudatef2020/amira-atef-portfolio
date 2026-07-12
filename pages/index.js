import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Summary from "../components/Summary";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Footer from "../components/Footer";
import Divider from "../components/Divider";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg font-archivo text-ink">
      <Nav />
      <Hero />
      <Divider />
      <Summary />
      <Divider />
      <Skills />
      <Divider />
      <Experience />
      <Divider />
      <Projects />
      <Divider />
      <Education />
      <Divider />
      <Footer />
    </main>
  );
}

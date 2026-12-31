import Layout from "../components/layout/Layout";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import ChapterCards from "../components/chapters/ChapterCards";
import MembershipSection from "../components/membership/MembershipSection";
import TeamSection from "../components/team/TeamSection";

const Index = () => (
  <Layout>
    <Hero />
    <About />
    <section className="marco pb-14 md:pb-20">
      <h2 className="mb-8">Qué investiga cada capítulo</h2>
      <ChapterCards />
    </section>
    <MembershipSection />
    <TeamSection />
  </Layout>
);

export default Index;

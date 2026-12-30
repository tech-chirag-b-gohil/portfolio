import CopyMenu from "@/components/common/CopyMenu/CopyMenu";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Work from "@/components/Work/Work";
import Experience from "@/components/Experience/Experience";
import Skills from "@/components/Skills/Skills";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div className="site">
      <CopyMenu />
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

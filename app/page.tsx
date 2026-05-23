import Header from "@/components/Header";
import Home from "@/components/Home";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

const Page = () => {
  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Menu />
        <Contact />
      </main>
    </>
  );
};

export default Page;
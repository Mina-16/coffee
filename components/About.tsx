import Image from "next/image";
import { AboutItem } from "../types";

const aboutItems: AboutItem[] = [
  {
    title: "A Cozy Escape",
    description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fuga iusto provident totam tempora enim maiores adipisci.",
  },
  {
    title: "Quality & Sustainability",
    description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fuga iusto provident totam tempora enim maiores adipisci.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Image src="/img/about-img.png" alt="coffee" height={500} width={500} className="w-full" />
          <div>
            <h2 className="font-['Oswald'] text-3xl uppercase text-gray-700 mb-3">
              <span className="text-[#c7a17a]">Caffein Cove</span> About Info
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima voluptatem hic odio autem magnam porro.
            </p>
            {aboutItems.map((item: AboutItem) => (
              <div key={item.title} className="mt-8">
                <h3 className="font-['Oswald'] text-xl text-gray-700 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
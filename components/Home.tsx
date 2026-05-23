import Image from "next/image";

const Home = () => {
  return (
    <section
      id="home"
      className="bg-[#f1f1f1] bg-center bg-no-repeat bg-cover"
      style={{ backgroundImage: "url('/img/home-bg.png')" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen gap-6 md:gap-12 items-center pt-[90px] pb-12 md:pb-0">
          <div className="order-2 md:order-1 text-center md:text-left">
            <h3 className="font-['Oswald'] text-xl md:text-2xl font-light text-gray-700">
              Black coffee is awesome
            </h3>
            <h1 className="font-['Oswald'] text-4xl sm:text-5xl lg:text-7xl text-gray-700 my-4 md:my-5 leading-tight">
              TIME DISCOVER COFFEE HOUSE
            </h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md mx-auto md:mx-0">
              We care about quality and sustainability, sourcing ethically and
              using eco-friendly practices — because great coffee should make a difference.
            </p>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 mt-6 md:mt-8 bg-[#c7a17a] text-white px-6 md:px-7 py-3 md:py-4 rounded-full font-medium transition-colors duration-300 hover:bg-gray-700"
            >
              Explore more
              <i className="fa-solid fa-cart-shopping" />
            </a>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <Image
              src="/img/coffee.png"
              alt="coffee-home"
              height={500}
              width={500}
              className="w-full max-w-xs sm:max-w-sm md:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
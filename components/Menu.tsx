import Image from "next/image";
import { MenuItem } from "../types";

const menuItems: MenuItem[] = [
  { id: 1, img: "/img/menu-1.png", alt: "Espreso",    name: "Espreso",    price: "$19.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 2, img: "/img/menu-2.png", alt: "Americano",  name: "Americano",  price: "$14.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 3, img: "/img/menu-3.png", alt: "Cappuccino", name: "Cappuccino", price: "$12.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 4, img: "/img/menu-4.png", alt: "Cappuccino", name: "Cappuccino", price: "$19.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 5, img: "/img/menu-5.png", alt: "Cappuccino", name: "Cappuccino", price: "$18.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 6, img: "/img/menu-6.png", alt: "Espreso",    name: "Espreso",    price: "$15.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 7, img: "/img/menu-7.png", alt: "Espreso",    name: "Espreso",    price: "$12.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
  { id: 8, img: "/img/menu-8.png", alt: "Espreso",    name: "Espreso",    price: "$12.99", description: "A strong, rich coffee made by forcing hot water through finely-ground coffee beans." },
];

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard = ({ item }: MenuCardProps) => (
  <div className="flex items-center border border-gray-200 p-4 sm:p-5 my-4 sm:my-6 gap-3 sm:gap-0">
    {/* Image: overlap effect only on sm+ to avoid mobile overflow */}
    <div className="flex-shrink-0 sm:-ml-10 z-10">
      <Image
        src={item.img}
        alt={item.alt}
        height={80}
        width={80}
        className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
      />
    </div>

    <div className="flex-1 min-w-0 sm:ml-4 px-2 sm:px-0">
      <h3 className="font-['Oswald'] text-lg sm:text-xl text-gray-700 mb-1 sm:mb-3 truncate">
        {item.name}
      </h3>
      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed line-clamp-2">
        {item.description}
      </p>
    </div>

    <div className="flex-shrink-0 border-l border-gray-200 pl-3 sm:pl-5">
      <p className="text-base sm:text-xl font-semibold text-[#c7a17a] whitespace-nowrap">
        {item.price}
      </p>
    </div>
  </div>
);

const Menu = () => {
  const leftCol  = menuItems.slice(0, 4);
  const rightCol = menuItems.slice(4);

  return (
    <section id="menu" className="py-16 md:py-24 bg-[#fbfbfb]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <span className="text-[#c7a17a] text-lg">Set Menu</span>
          <h2 className="font-['Oswald'] text-3xl md:text-4xl font-normal uppercase text-gray-700">
            Our Popular Menu
          </h2>
        </div>

        {/* Single column on mobile, two columns on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-20 mt-6 md:mt-8">
          <div>{leftCol.map((item)  => <MenuCard key={item.id} item={item} />)}</div>
          <div>{rightCol.map((item) => <MenuCard key={item.id} item={item} />)}</div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
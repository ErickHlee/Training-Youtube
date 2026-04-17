import { useRef, useState } from "react";
import { categories } from "../constants/CategoriesConstants";

const Topic = () => {
  const [activeCategory, setActiveCategory] = useState<number>(1);

  const handleCategory = (index: number) => {
    if (activeCategory === null) {
      setActiveCategory(1);
    }

    setActiveCategory(index);
  };

  const scrollContainerRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 200;
      container.scrollLeft +=
        direction == "left" ? -scrollAmount : scrollAmount;
    }
  };

  return (
    <div className="mt-[64px] ml-[72px] w-full px-5">
      <button onClick={() => scroll("left")}>←</button>

      <ul
        ref={scrollContainerRef}
        className="flex gap-3 overflow-x-hidden scroll-smooth"
      >
        {categories.map((category) => (
          <li
            onClick={() => handleCategory(category.id)}
            key={category.id}
            className={`rounded-md px-3 py-1 text-nowrap text-md ${category.id === activeCategory ? "bg-white text-black font-semibold" : "bg-[var(--element-color)] white-text"}`}
          >
            {category.title}
          </li>
        ))}
      </ul>
      <button onClick={() => scroll("right")}>→</button>
    </div>
  );
};

export default Topic;

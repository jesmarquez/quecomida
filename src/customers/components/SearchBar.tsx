import { useState } from "react";

interface PropsSearchBar {
  getSearchText: (searchText: string) => void;
  getSelector: (selector: string) => void;
}

interface Selector {
  index: number;
  title: string;
}

const options: Selector[] = [
  {
    index: 0,
    title: "All meals",
  },
  {
    index: 1,
    title: "VEGAN",
  },
  {
    index: 2,
    title: "GLUTEN_FREE",
  },
  {
    index: 3,
    title: "CARNIVORE",
  },
  {
    index: 4,
    title: "ITALIAN",
  },
];
const styleActiveButton =
  "px-md py-sm bg-primary text-on-primary rounded-full font-label-md text-label-md transition-transform hover:scale-105 active:scale-95 whitespace-nowrap";
const styleInactiveButton =
  "px-md py-sm bg-transparent text-on-surface-variant hover:bg-surface-container-highest rounded-full font-label-md text-label-md transition-colors whitespace-nowrap";

export const SearchBar = ({ getSearchText, getSelector }: PropsSearchBar) => {
  const [selectorCurrent, setSelectorCurrent] = useState<number>(0);

  const onClickBtn = (index: number) => {
    console.log(index);
    setSelectorCurrent(index);
    getSelector(options[index].title);
  };

  const handleInputSearchChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const value = e.currentTarget.value;
      getSearchText(value);
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-gutter w-full mb-lg sticky top-24 z-30 pointer-events-none">
      <div className="bg-surface/90 backdrop-blur-md rounded-xl p-xs flex flex-col md:flex-row items-center justify-between shadow-[0_4px_30px_rgba(74,66,56,0.06)] pointer-events-auto">
        <div className="flex items-center gap-sm overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar pl-sm">
          {options.map((option, index) => (
            <button
              key={ index }
              className={
                option.index === selectorCurrent
                  ? styleActiveButton
                  : styleInactiveButton
              }
              onClick={() => onClickBtn(option.index)}
            >
              {option.title}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-sm mt-sm md:mt-0 px-sm md:pr-sm">
          <div className="relative group">
            <input
              className="w-full md:w-60 h-12 bg-surface-container rounded-full pl-lg pr-md font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              placeholder="Search by ingredient or chef..."
              type="text"
              onKeyDown={(e) => handleInputSearchChange(e)}
            />
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant/70 group-focus-within:text-primary transition-colors">
              search
            </span>
          </div>
          <button className="h-12 w-12 flex items-center justify-center bg-surface-container hover:bg-surface-container-highest text-on-surface rounded-full transition-colors">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </div>
    </div>
  );
};

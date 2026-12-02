import { useEffect, useState } from "react";
import { MealCard } from "../components/MealCard";
import { getMealsPublic } from "../actions/get-meals.action";
import type { Meal } from "../../vendors/interfaces/meals.response.interface";
import { SearchBar } from "../components/SearchBar";

export const MealsPage = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [selector, setSelector] = useState<string>('All meals');
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [mealsSelected, setMealsSelected] = useState<Meal[]>([]);

  useEffect(() => {
    async function getMeals() {
      try {
        const data = await getMealsPublic();
        setMeals(data);
      } catch (error) {
        console.log(error);
      }
    }

    getMeals();
  }, []);

  const getSelector = (selectorChoosed: string) => {
    console.log("getselector", selectorChoosed);
    setSelector(selectorChoosed);

    if (selectorChoosed === 'All meals') {
      setFilter(undefined);
      setMealsSelected([]);
      return;
    }

    const mealsToRender =  (meals.filter((meal) => {
      const isFound = meal.dietaryTags.find( dt => dt === selectorChoosed);
      if (isFound === undefined) {
        return false;
      } else {
        return true;
      }
    }));

    console.log(mealsToRender);
    setMealsSelected(mealsToRender);
  };

  const filterMeals = (text: string) => {
    console.log("filter meal");
    console.log(text);

    if (text !== undefined) {
      console.log('create meals list filtered');

      if (selector === 'All meals') {
        const mealsToRender =  (meals.filter((meal) => {
          const isFound = meal.title.includes(text);
          if (isFound === false) {
            return false;
          } else {
            return true;
          }
        }));
        setMealsSelected(mealsToRender);
        console.log(mealsToRender);
      } else {
        const mealsToRender =  (mealsSelected.filter((meal) => {
          const isFound = meal.title.includes(text);
          if (isFound) {
            return true;
          } else {
            return false;
          }
        }));
        console.log(mealsToRender);
        setMealsSelected(mealsToRender);
      }
    }
    setFilter(text);
  };

  return (
    <main className="w-full pt-20">
      <div className="flex flex-col w-full relative">
        <div className="relative w-full h-128 min-h-100 flex items-center justify-center overflow-hidden mb-lg">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://res.cloudinary.com/dw0my0f6o/image/upload/v1796149831/food-marketplace/bodegon_comida_casera_home_redondo_w49esu.png"
              alt="Comida casera Sazona"
              className="w-full h-full object-contain transition-transform duration-[10000ms] hover:scale-105 rounded-2xl"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/40 to-transparent mix-blend-multiply"></div>
          <div className="relative z-10 text-center max-w-200 px-gutter flex flex-col items-center">
            <span className="font-label-md text-label-md text-primary uppercase tracking-[0.2em] mb-sm">
              Tus cocineros
            </span>
            <h1 className="font-display-lg text-display-lg text-surface-bright mb-md text-balance drop-shadow-[0_2px_12px_rgba(33,27,18,0.4)]">
              El sabor de casa, cerca de ti.
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-low max-w-150 drop-shadow-[0_1px_4px_rgba(33,27,18,0.5)]">
              Saborea el esmero y la tradición en cada bocado, compartidos por cocineros locales
              justo en tu propia comunidad.
            </p>
          </div>
        </div>

        <SearchBar getSearchText={filterMeals} getSelector={getSelector} />

        <div className="max-w-container-max mx-auto px-gutter w-full pb-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-md gap-y-xl">

            {
              meals.length === 0  && <div className="text-center py-lg text-on-surface-variant">No meals!</div>
            }

            {
              selector !== 'All meals' && mealsSelected.length === 0 && <div className="text-center text-headline-lg py-lg text-on-surface-variant">No meals!</div>
            }
            {selector === 'All meals' && filter === undefined && meals.map((m) => (
              <MealCard key={m.id} {...m} />
            ))}
            {selector === 'All meals' && filter !== undefined && mealsSelected.map((m) => (
              <MealCard key={m.id} {...m} />
            ))}

            {selector !== 'All meals' && mealsSelected.map((m) => (
              <MealCard key={m.id} {...m} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

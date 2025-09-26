import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HotRecipes = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    // on mount
    getRecipes();

    async function getRecipes() {
      const res = await fetch(
        "https://dummyjson.com/recipes?limit=4&skip=0&select=name,image"
      );
      const data = await res.json();
      console.log(data.recipes);
      setRecipes(data.recipes);
    }
  }, []);

  return (
<section className="bg-[#316D62] text-white pt-8 pb-12">
<div className="max-w-7xl m-auto px-4">
        <h2 className="flex items-center justify-center gap-4 font-bold text-2xl pt-8">
          <div className="h-[3px] w-[50px] bg-white "></div>
          HOT RECIPES
          <div className="h-[3px] w-[50px] bg-white "></div>
        </h2>
        <p className="text-center uppercase pb-8 text-white/90">
          Locally sourced, organic ingredients for a fresh and eco-friendly
          experience
        </p>

        <div className="flex gap-8 py-8 overflow-x-auto scrollbar-hide">
          {recipes.map((recipe) => {
            return (
              <Link
                key={recipe.id}
                to={`recipe/${recipe.id}`}
                className="rounded-2xl p-4 border border-white/20 flex flex-col gap-4 bg-white/5 hover:bg-white/10 transition"
              >
                <img
                  className="rounded-2xl border border-white/20"
                  src={recipe.image}
                  alt={recipe.name}
                />
                <p className="font-bold text-xl text-white">{recipe.name}</p>
              </Link>
            );
          })}
        </div>
        <div className="flex justify-center gap-2 mt-10 py-14 ">
  <span className="w-3 h-3 bg-white rounded-full"></span>
  <span className="w-3 h-3 bg-white rounded-full"></span>
  <span className="w-3 h-3 bg-white rounded-full"></span>
  <span className="w-3 h-3 bg-white rounded-full"></span>
</div>

      </div>
    </section>
  );
};

export default HotRecipes;

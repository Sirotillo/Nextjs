"use client";
import { memo, useEffect, useState } from "react";
import Image from "next/image";

const RecipesView = () => {
  const [recipes, setRecipes] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">Recipes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
              <Image
                src={recipe.image || "/placeholder.png"}
                alt={recipe.name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-1">{recipe.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{recipe.cuisine}</p>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-500">⭐</span>
                <span className="text-gray-700">{recipe.rating}</span>
              </div>

              <p className="text-sm text-gray-600">
                Prep Time: {recipe.prepTimeMinutes} mins
              </p>
              <p className="mt-2 font-bold text-green-600">
                {recipe.mealType?.join(", ")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(RecipesView);

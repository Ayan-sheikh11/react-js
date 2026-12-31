import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

const ShowReciepe = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        // Params se aane wali id (string) ko recipe id (number) se match karna
        const matchedRecipe = data.recipes.find(
          (item) => item.id === Number(id)
        );
        setRecipe(matchedRecipe || null);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching recipe:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600 animate-pulse">
          Loading recipe #{id}...
        </p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <p className="text-xl font-semibold text-slate-800 mb-4">
          Recipe #{id} nahi mili.
        </p>
        <Link
          to={-1}
          className="px-5 py-2.5 bg-orange-500 text-white font-medium rounded-xl hover:bg-orange-600 transition"
        >
          ← Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-orange-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-orange-400 via-amber-500 to-rose-500" />

        {/* Hero Image Section */}
        <div className="relative h-72 md:h-96 w-full bg-slate-200">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          <Link
            to={-1}
            className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-slate-800 font-medium px-4 py-2 rounded-xl shadow hover:bg-white transition text-sm"
          >
            ← Back
          </Link>
          <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow">
            {recipe.cuisine}
          </span>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-10">
          {/* Title & Rating */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700">
                  ID #{recipe.id}
                </span>
                {recipe.mealType?.map((type, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800"
                  >
                    {type}
                  </span>
                ))}
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {recipe.difficulty}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                {recipe.name}
              </h1>
            </div>

            <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-2xl border border-orange-100 self-start">
              <span className="text-xl">⭐</span>
              <div>
                <p className="font-bold text-slate-900 leading-none">
                  {recipe.rating} / 5
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  ({recipe.reviewCount} reviews)
                </p>
              </div>
            </div>
          </div>

          {/* Quick Info Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-8 text-center">
            <div>
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Prep Time
              </p>
              <p className="text-lg font-bold text-slate-800">
                {recipe.prepTimeMinutes} mins
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Cook Time
              </p>
              <p className="text-lg font-bold text-slate-800">
                {recipe.cookTimeMinutes} mins
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Servings
              </p>
              <p className="text-lg font-bold text-slate-800">
                {recipe.servings} people
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Calories
              </p>
              <p className="text-lg font-bold text-slate-800">
                {recipe.caloriesPerServing} kcal
              </p>
            </div>
          </div>

          {/* Ingredients & Instructions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ingredients List */}
            <div className="md:col-span-1 bg-orange-50/60 p-6 rounded-2xl border border-orange-100 h-fit">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Ingredients
              </h2>
              <ul className="space-y-2.5">
                {recipe.ingredients?.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-slate-700 text-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Instructions
              </h2>
              <ol className="space-y-4">
                {recipe.instructions?.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="w-7 h-7 rounded-full bg-orange-500 text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-slate-700 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Tags Footer */}
          {recipe.tags?.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-slate-500 mr-1">
                Tags:
              </span>
              {recipe.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowReciepe;

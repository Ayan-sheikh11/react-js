import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';

const Recipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/recipes')
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching recipes:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600 animate-pulse">
          Loading recipes...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-orange-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 flex flex-col justify-between text-center transition-all duration-300 hover:-translate-y-1 overflow-hidden min-h-[160px]"
            >
              {/* Top Gradient Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-amber-500 to-rose-500" />

              {/* Recipe Name */}
              <h2 className="text-xl font-bold text-slate-800 my-4 group-hover:text-orange-600 transition-colors">
                {item.name}
              </h2>

              {/* Dynamic Link Button */}
              <Link
                to={`/reciepe/${item.id}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 text-white font-medium py-2.5 px-4 rounded-xl hover:bg-orange-600 transition shadow-sm"
              >
                <span>View Recipe</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipe;

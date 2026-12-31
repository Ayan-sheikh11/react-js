import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';

const Profile = () => {
  const { name } = useParams();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/quotes')
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching quotes:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600 animate-pulse">
          Loading quotes...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-slate-800">
            Hello, <span className="text-indigo-600">{name || 'Guest'}</span> 👋
          </h1>
          <p className="text-slate-500 mt-1">
            Select an author below to read their full quote
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Top Gradient Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

              <div>
                {/* Quote Number Badge & Author Initial Avatar */}
                <div className="flex items-center justify-between mb-4">
                 
                  <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
                    {item.id}
                  </div>
                </div>

                {/* Author Name */}
                <h2 className="text-xl font-bold text-slate-800 text-center my-4 group-hover:text-indigo-600 transition-colors">
                  {item.author}
                </h2>
              </div>

              {/* Dynamic Link Button */}
              <Link
                to={`/quote/${item.id}`}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-medium py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition shadow-sm"
              >
                <span>View Quote</span>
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

export default Profile;

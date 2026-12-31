import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

const Quote = () => {
  const { id } = useParams();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/quotes`)
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching quotes:", err);
        setLoading(false);
      });
  }, []);

  const findQuote = quotes.find((d) => d.id == id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600 animate-pulse">
          Loading quote...
        </p>
      </div>
    );
  }

  if (!findQuote) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <p className="text-xl font-semibold text-slate-800 mb-4">
          Quote not found.
        </p>
        <Link
          to={-1}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50 p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10 relative overflow-hidden">
        {/* Decorative top accent bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Quote badge */}
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full mb-6">
          Quote #{findQuote.id}
        </span>

        {/* Quote text */}
        <blockquote className="text-2xl md:text-3xl font-serif italic text-slate-800 leading-relaxed mb-6">
          “{findQuote.quote}”
        </blockquote>

        {/* Divider */}
        <div className="w-12 h-0.5 bg-indigo-200 mb-4" />

        {/* Author & Back button */}
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900">
            — {findQuote.author}
          </h1>

          <Link
            to={-1}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
          >
            ← Back to Quotes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Quote;

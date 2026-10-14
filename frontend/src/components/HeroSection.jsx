import React, { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const btnPrimary =
  "w-full md:w-auto md:min-w-32 md:shrink-0 m-1 bg-blue-800 text-white hover:bg-blue-900 px-6 py-3 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const HeroSection = () => {
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (keyword.trim()) params.append("keyword", keyword.trim());
    if (city) params.append("city", city);

    const queryString = params.toString();
    
    navigate(queryString ? `/?${queryString}` : "/");
  };

  return (
    <div className="bg-blue-100 p-4 sm:p-6 mt-4 sm:mt-8 mx-4 sm:mx-6 lg:mx-14 rounded text-blue-900 flex items-center flex-col">
      <div className="flex items-center flex-col py-6 sm:py-8 text-center">
        <h1 className="font-bold text-3xl sm:text-4xl">
          The Smarter Way to Navigate Your Tech Career
        </h1>
        <p className="pt-2 font-light text-base sm:text-lg">
          From high-growth startups to enterprise leaders, find roles tailored
          to your skills and experience level.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mb-6 sm:mb-12 flex w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-blue-800 bg-white p-1.5 shadow-md md:flex-row md:items-stretch"
      >
        <div className="flex min-h-14 min-w-0 w-full items-center border-b border-blue-200 px-4 md:flex-1 md:border-b-0 md:border-r md:border-blue-300">
          <Search className="mr-3 h-6 w-6 shrink-0 text-blue-800" />
          <input
            type="text"
            placeholder="Search role or company name..."
            className="min-w-0 w-full bg-transparent py-3 text-base text-blue-900 placeholder:text-gray-400 focus:outline-none"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="flex min-h-14 min-w-0 w-full items-center px-4 md:w-48 md:shrink-0 md:border-r md:border-blue-300">
          <MapPin className="mr-3 h-6 w-6 shrink-0 text-blue-800" />

          <select
            name="Cities"
            id="Cities"
            className="min-w-0 w-full cursor-pointer appearance-none bg-transparent py-3 text-base font-semibold text-blue-900 focus:outline-none"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Select City</option>
            <option value="Lahore">Lahore</option>
            <option value="Karachi">Karachi</option>
            <option value="Sargodha">Sargodha</option>
            <option value="Islamabad">Islamabad</option>
          </select>
        </div>

        <button type="submit" className={btnPrimary}>
          Search
        </button>
      </form>
    </div>
  );
};

export default HeroSection;
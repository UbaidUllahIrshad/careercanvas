import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from './JobCard';
import { apiRequest } from '../services/api';

const JobListings = ({ limit, heading = 'Available Positions' }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const city = searchParams.get('city') || '';

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (city) params.append('city', city);

        const queryString = params.toString();
        const endpoint = queryString ? `/jobs?${queryString}` : '/jobs';

        const data = await apiRequest(endpoint);
        setJobs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.warn('Error fetching jobs:', error.message);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [keyword, city]);

  const displayedJobs = limit ? jobs.slice(0, limit) : jobs;

  const getFilterHeading = () => {
    if (keyword && city) return `Showing results for "${keyword}" in ${city}`;
    if (keyword) return `Showing results for "${keyword}"`;
    if (city) return `Showing jobs in ${city}`;
    return heading;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 pb-4 border-b border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-blue-950">{getFilterHeading()}</h2>
          <p className="text-sm text-gray-500 mt-1">
            Explore verified opportunities across top engineering and tech teams
          </p>
        </div>
        <span className="mt-3 sm:mt-0 text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-800 rounded-full w-fit">
          {displayedJobs.length} {displayedJobs.length === 1 ? 'Job' : 'Jobs'} Listed
        </span>
      </div>

      {loading ? (
        <div className="min-h-[300px] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : displayedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedJobs.map((job) => (
            <JobCard key={job._id || job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <p className="text-base font-semibold text-gray-700">No jobs found</p>
          <p className="text-sm text-gray-500 mt-1">
            {keyword || city
              ? 'Try searching with different keywords or clearing your city filter.'
              : 'Check back shortly or post a new opening.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default JobListings;
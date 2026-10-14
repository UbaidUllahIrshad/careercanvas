import React, { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { apiRequest } from '../services/api';

const SavedJobs = () => {
  const [loading, setLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const data = await apiRequest('/bookmarks', 'GET');
        setSavedJobs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  const handleBookmarkRemoved = (removedId) => {
    setSavedJobs((prev) => prev.filter((j) => (j._id || j.id) !== removedId));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-blue-950 mb-6">Saved Jobs</h1>

        {loading ? (
          <p className="text-gray-500">Loading saved jobs...</p>
        ) : savedJobs.length === 0 ? (
          <p className="text-gray-500">No saved jobs found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedJobs.map((job) => (
              <JobCard
                key={job._id || job.id}
                job={job}
                initialIsBookmarked={true}
                onBookmarkRemoved={handleBookmarkRemoved}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
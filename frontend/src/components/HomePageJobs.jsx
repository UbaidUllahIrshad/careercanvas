import React, { useState, useEffect } from 'react';
import JobCard from './JobCard';



const HomePageJobs = () => {
 
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // const data = await apiRequest('http://localhost:5000/api/'); before nginx
        const data = apiRequest('/api/');
        setJobs(data);
      } catch (error) {
        console.warn('Backend offline or not found', error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);


  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

      <div class="flex flex-col sm:flex-row items-center justify-center mb-8 pb-4 border-b border-gray-200">
    <h2 class="text-2xl font-bold text-blue-950 text-center">Recent Jobs</h2>
</div>


      {loading ? (
        <div className="min-h-[300px] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
        </div>

      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:grid-cols-3">
          {jobs.slice(0,3).map((job) => (
            <JobCard key={job._id || job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <p className="text-base font-semibold text-gray-700">No jobs available right now</p>
          <p className="text-sm text-gray-500 mt-1">Check back shortly or post a new opening.</p>
        </div>
      )}
    </div>
  );
}
export default HomePageJobs


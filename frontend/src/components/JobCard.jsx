import React, { useState } from 'react';
import { MapPin, Building2, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const JobCard = ({ job, initialIsBookmarked = false, onBookmarkRemoved }) => {
  if (!job) return null;

  const { user } = useAuth();
  const jobId = job._id || job.id;

  const jobOwnerId = job.userId || job.postedBy?.id || job.postedById;

  const isOwner =
    user?.role === 'employer' &&
    Boolean(user?.id) &&
    Boolean(jobOwnerId) &&
    String(user.id) === String(jobOwnerId);

  const isCandidate = user?.role === 'candidate';

  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked);
  const [loadingBookmark, setLoadingBookmark] = useState(false);

  const handleToggleBookmark = async (e) => {
    e.preventDefault();
    if (loadingBookmark) return;

    try {
      setLoadingBookmark(true);
      const data = await apiRequest(`/bookmarks/${jobId}`, 'POST');

      const newStatus = data.bookmarked;
      setIsBookmarked(newStatus);

      if (!newStatus && onBookmarkRemoved) {
        onBookmarkRemoved(jobId);
      }
    } catch (err) {
      console.error('Failed to toggle bookmark:', err.message);
    } finally {
      setLoadingBookmark(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between relative">
      <div>
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-bold text-xl text-blue-900">{job.title}</h3>
            <p className="flex items-center text-sm text-gray-600 mt-1 font-medium">
              <Building2 className="w-4 h-4 mr-1 text-gray-400" />
              {job.company}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
              {job.jobType || 'Full-time'}
            </span>

            {isCandidate && (
              <button
                type="button"
                onClick={handleToggleBookmark}
                disabled={loadingBookmark}
                title={isBookmarked ? 'Remove bookmark' : 'Save job'}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Save job'}
                className="p-1.5 rounded-lg border border-gray-200 hover:border-blue-300 text-gray-400 hover:text-blue-700 hover:bg-blue-50 transition-colors disabled:opacity-50"
              >
                <Bookmark
                  className={`w-4 h-4 transition-colors ${
                    isBookmarked ? 'fill-blue-700 text-blue-700' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 text-sm mt-4 line-clamp-2">
          {job.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-gray-500">
          <span className="flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1 text-gray-400" />
            {job.city}
          </span>
          <span className="font-semibold text-gray-700">
            {job.salary || 'Competitive'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isOwner && (
            <>
              <Link
                to={`/edit-job/${jobId}`}
                className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-md transition-colors"
              >
                Edit
              </Link>

              <Link
                to={`/delete-job/${jobId}`}
                className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded-md transition-colors"
              >
                Delete
              </Link>
            </>
          )}

          <Link
            to={`/job/${jobId}`}
            className="text-sm font-semibold text-blue-800 hover:text-blue-950 transition-colors"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
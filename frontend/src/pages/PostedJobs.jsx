import React, { useState, useEffect } from 'react';
import { Users, X, Briefcase } from 'lucide-react';
import { apiRequest } from '../services/api';

const PostedJobs = () => {
  const [postedJobs, setPostedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchPostedJobs = async () => {
      try {
        setLoading(true);
        const data = await apiRequest('/jobs/my-jobs');
        
        const jobsList = Array.isArray(data) ? data : data.jobs || [];
        setPostedJobs(jobsList);
      } catch (error) {
        console.error('Error fetching posted jobs:', error);
        setPostedJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPostedJobs();
  }, []);

  const handleViewApplicants = async (job) => {
    setSelectedJob(job);
    setModalOpen(true);
    setLoadingApplicants(true);

    try {
      const jobId = job.id || job._id;
      const data = await apiRequest(`/applications/jobs/${jobId}`);
      
      const appsList = Array.isArray(data) ? data : data.applications || [];
      setApplicants(appsList);
    } catch (error) {
      console.error('Error fetching applicants:', error);
      setApplicants([]);
    } finally {
      setLoadingApplicants(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-blue-950 mb-6">My Posted Jobs</h1>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : postedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {postedJobs.map((job) => (
            <div
              key={job._id || job.id}
              className="group flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-blue-950">{job.title}</h3>
                    {job.company && (
                      <p className="mt-1 text-sm font-medium text-gray-600">
                        {job.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600">
                  <span>{job.city || 'Remote'}</span>
                  <span aria-hidden="true" className="text-blue-300">•</span>
                  <span>{job.jobType || 'Full-time'}</span>
                  {job.salary && (
                    <>
                      <span aria-hidden="true" className="text-blue-300">•</span>
                      <span>{job.salary}</span>
                    </>
                  )}
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  Posted on {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently'}
                </p>
              </div>

              <div className="mt-6">
                <button
                  onClick={() => handleViewApplicants(job)}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <Users className="w-4 h-4" />
                  View Applicants
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">You haven't posted any jobs yet.</p>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col p-6">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Applicants for {selectedJob?.title}
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  {applicants.length} {applicants.length === 1 ? 'applicant' : 'applicants'} total
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto py-4 flex-1">
              {loadingApplicants ? (
                <div className="flex justify-center py-8">
                  <div className="w-6 h-6 border-2 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : applicants.length > 0 ? (
                <div className="space-y-4">
                  {applicants.map((app) => {
                    const applicantName = app.name || app.candidate?.name || app.user?.name || "Anonymous Applicant";
                    const applicantEmail = app.email || app.candidate?.email || app.user?.email || "No email provided";
                    const resumeLink = app.link || app.resume;

                    return (
                      <div
                        key={app.id || app._id}
                        className="p-4 border rounded-lg hover:border-blue-300 transition-colors bg-gray-50 flex items-center justify-between"
                      >
                        <div>
                          <h4 className="font-semibold text-gray-900 text-base">
                            {applicantName}
                          </h4>

                          <p className="text-sm text-gray-600 mt-0.5">
                            {applicantEmail}
                          </p>
                        </div>

                        {resumeLink && (
                          <a
                            href={resumeLink.startsWith("http") ? resumeLink : `https://${resumeLink}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-blue-800 text-white px-3 py-2 rounded hover:bg-blue-900 transition-colors font-medium shrink-0"
                          >
                            View Resume / Portfolio
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Briefcase className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                  <p>No applicants have applied for this position yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostedJobs;
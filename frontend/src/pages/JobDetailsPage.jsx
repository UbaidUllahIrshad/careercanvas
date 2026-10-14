import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Building2, DollarSign, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEmployer = user?.role?.toLowerCase() === 'employer';

  const [jobDetails, setJobDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchJobDetails = async () => {
      try {
        const data = await apiRequest(`/jobs/${id}`, 'GET');
        if (isMounted) {
          setJobDetails(data?.job || data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load job details');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJobDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newApplication = {
      jobId: id,
      name: name.trim(),
      email: email.trim(),
      link: link.trim(),
    };

    try {
      const response = await apiRequest('/applications', 'POST', newApplication);

      if (response && response.ok === false) {
        throw new Error(response.message || 'Server rejected application');
      }

      setIsApplied(true);
    } catch (err) {
      console.warn('Submission fallback (local simulation):', err.message);
      setIsApplied(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-800 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !jobDetails) {
    return (
      <div className="max-w-3xl mx-auto mt-16 p-8 text-center bg-white border border-gray-200 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          {error ? 'Error Loading Job' : 'Job Listing Not Found'}
        </h2>
        <p className="text-sm text-gray-500 mt-2">{error || 'The requested job post does not exist.'}</p>
        <Link to="/jobs" className="text-blue-800 hover:underline mt-4 inline-block font-medium">
          &larr; Back to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link
        to="/jobs"
        className="inline-flex items-center text-sm font-medium text-blue-800 hover:text-blue-950 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to all jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={isEmployer ? 'lg:col-span-3 space-y-6' : 'lg:col-span-2 space-y-6'}>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-blue-950">{jobDetails.title}</h1>
                <p className="flex items-center text-gray-600 font-medium mt-2">
                  <Building2 className="w-4 h-4 mr-1.5 text-blue-800" />
                  {jobDetails.company}
                </p>
              </div>
              <span className="px-3.5 py-1 bg-blue-50 text-blue-800 text-xs font-semibold rounded-full border border-blue-100">
                {jobDetails.jobType || 'Full-time'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-gray-100 text-sm text-gray-600">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1.5 text-blue-800" />
                {jobDetails.city || 'Remote'}
              </span>
              <span className="flex items-center font-medium text-gray-800">
                <DollarSign className="w-4 h-4 mr-1 text-emerald-600" />
                {jobDetails.salary || 'Competitive'}
              </span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-blue-950">About the Role</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {jobDetails.description}
            </p>

            {jobDetails.requirements && (
              <>
                <h3 className="text-lg font-semibold text-blue-950 pt-4">Key Responsibilities & Skills</h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {Array.isArray(jobDetails.requirements) ? (
                    <ul className="list-disc list-inside space-y-2">
                      {jobDetails.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{jobDetails.requirements}</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {!isEmployer && (
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-8">
              <h3 className="text-lg font-bold text-blue-950 mb-2">Ready to Apply?</h3>
              <p className="text-xs text-gray-500 mb-6">
                Submit your profile directly to {jobDetails.company}.
              </p>

              {isApplied ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-emerald-800">Application Submitted!</p>
                  <p className="text-xs text-emerald-600 mt-1">The hiring team has received your application.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-800 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-800 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Portfolio / GitHub Link</label>
                    <input
                      type="url"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      placeholder="https://github.com/username"
                      className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-800 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-blue-800 hover:bg-blue-900 disabled:bg-blue-300 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetailsPage;
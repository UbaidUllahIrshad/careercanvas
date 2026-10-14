import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Building2, Mail, Phone } from 'lucide-react';
import { apiRequest } from '../services/api';

const EditJob = () => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [jobType, setJobType] = useState('Full-time');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [companyOverview, setCompanyOverview] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await apiRequest(`/jobs/${id}`,'GET');

        
        setTitle(data.title || '');
        setCompany(data.company || '');
        setCity(data.city || '');
        setJobType(data.jobType || 'Full-time');
        setSalary(data.salary || '');
        setDescription(data.description || '');
        setRequirements(
          Array.isArray(data.requirements) 
            ? data.requirements.join('\n') 
            : data.requirements || ''
        );
        setCompanyOverview(data.companyOverview || '');
        setContactEmail(data.contactEmail || '');
        setContactPhone(data.contactPhone || '');

      } catch (err) {
        console.warn('Failed to load job:', err.message);
      }
    };

    fetchJob();
  }, [id]); 

  const updateJob = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const updatedJob = {
      _id: id,
      title: title.trim(),
      company: company.trim(),
      city: city.trim(),
      jobType,
      salary: salary.trim() || 'Competitive',
      description: description.trim(),
      requirements: requirements
        .split('\n')
        .map((r) => r.trim())
        .filter((r) => r !== ''),
      companyOverview: companyOverview.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
    };

    try {
      const data = await apiRequest(`jobs/${id}`,'PUT',updatedJob);
      if (!response.ok) {
        throw new Error('Server rejected job update');
      }

      navigate('/job');
    } catch (error) {
      console.warn('Error updating job:', error.message);
      navigate('/job');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-8 sm:p-10">
        
        <div className="text-center mb-8 border-b border-gray-100 pb-6">
          <h1 className="text-3xl font-extrabold text-blue-950">Edit Job Listing</h1>
          <p className="text-sm text-gray-500 mt-2">
            Fill in the details below to publish your position to qualified candidates.
          </p>
        </div>

        <form onSubmit={updateJob} className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
              <Briefcase className="w-5 h-5 mr-2 text-blue-800" />
              Role Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Job Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Job Type *
                </label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Location / City *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Lahore, Pakistan"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Salary / Compensation
                </label>
                <div className="relative">
                  <DollarSign className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. PKR 180k - 250k / month"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Job Description *
                </label>
                <textarea
                  rows="4"
                  placeholder="Outline primary duties, mission, and day-to-day work..."
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition resize-y"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Key Requirements (One per line)
                </label>
                <p className="text-xs text-gray-400 mb-2">
                  Hit Enter between points to display clean bullet markers.
                </p>
                <textarea
                  rows="4"
                  placeholder="3+ years React & modern JavaScript&#10;Experience with REST APIs and databases&#10;Familiarity with Git and team workflows"
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition resize-y"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
              <Building2 className="w-5 h-5 mr-2 text-blue-800" />
              Company Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Systems Limited"
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Company Overview
                </label>
                <textarea
                  rows="3"
                  placeholder="Tell candidates about your company culture and vision..."
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition resize-y"
                  value={companyOverview}
                  onChange={(e) => setCompanyOverview(e.target.value)}
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Contact Email *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    placeholder="careers@company.com"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Contact Phone (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    placeholder="+92 300 1234567"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 bg-blue-800 hover:bg-blue-900 disabled:bg-blue-400 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2"
            >
              {isSubmitting ? 'Updating...' : 'Update Job Listing'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default EditJob;
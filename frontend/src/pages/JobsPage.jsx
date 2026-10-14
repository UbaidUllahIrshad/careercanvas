import React from 'react'
import JobListings from '../components/JobListings'

const JobsPage = () => {
  return (
     <div>
      <div className="max-w-4xl mx-auto mt-8 px-4">
        <h1 className="text-2xl font-bold text-blue-950 mb-6">Available Jobs</h1>
        <JobListings/>
        
      </div>
    </div>
  )
}

export default JobsPage

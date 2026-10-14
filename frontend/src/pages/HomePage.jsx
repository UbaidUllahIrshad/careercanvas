import React from 'react';
import HeroSection from '../components/HeroSection';
import JobListings from '../components/JobListings';

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <JobListings limit={3} heading="Recent Jobs" />
    </div>
  );
};

export default HomePage;
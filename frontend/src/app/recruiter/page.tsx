'use client';
import { useState } from 'react';

export default function RecruiterDashboard() {
  const [jobTitle, setJobTitle] = useState('');
  const [requirements, setRequirements] = useState('');

  const handlePostJob = async () => {
    console.log('Posting job:', jobTitle, requirements);
    
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Post a Job</h1>
      <input
        type="text"
        placeholder="Job Title"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />
      <input
        type="text"
        placeholder="Requirements (e.g., Degree)"
        value={requirements}
        onChange={(e) => setRequirements(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />
      <button
        onClick={handlePostJob}
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
      >
        Post Job
      </button>
    </div>
  );
}
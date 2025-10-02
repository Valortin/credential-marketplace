'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import JobCard from '../../components/JobCard';

interface Job {
  id: string;
  title: string;
  requirements: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    const fetchJobs = async () => {
      setJobs([
        { id: '1', title: 'Senior Dev', requirements: 'Degree + 5y exp' },
      ]);
    };
    fetchJobs();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Job Board</h1>
      <div className="grid gap-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}